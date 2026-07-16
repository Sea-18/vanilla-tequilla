import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaceLandmarker,
  FilesetResolver,
  GestureRecognizer,
} from "@mediapipe/tasks-vision";
import BirthdayGate from "../components/BirthdayGate";
import {
  memeMirrorReactionMap,
  memeMirrorReactions,
} from "../data/memeMirrorReactions";
import "../styles/memeMirror.css";

const MEDIAPIPE_VERSION = "0.10.35";
const WASM_PATH = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`;
const GESTURE_MODEL =
  "https://storage.googleapis.com/mediapipe-tasks/gesture_recognizer/gesture_recognizer.task";
const FACE_MODEL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

const HAND_HOLD_MS = 430;
const FACE_HOLD_MS = 620;
const HAND_INTERVAL_MS = 90;
const FACE_INTERVAL_MS = 170;
const REACTION_COOLDOWN_MS = 900;

function blendshapeMap(faceResult) {
  const categories = faceResult?.faceBlendshapes?.[0]?.categories ?? [];

  return Object.fromEntries(
    categories.map((category) => [category.categoryName, category.score])
  );
}

function inferFacialReaction(faceResult) {
  const scores = blendshapeMap(faceResult);

  if (!Object.keys(scores).length) return null;

  const blinkLeft = scores.eyeBlinkLeft ?? 0;
  const blinkRight = scores.eyeBlinkRight ?? 0;
  const smileLeft = scores.mouthSmileLeft ?? 0;
  const smileRight = scores.mouthSmileRight ?? 0;
  const jawOpen = scores.jawOpen ?? 0;
  const browInnerUp = scores.browInnerUp ?? 0;
  const browOuterUp = Math.max(
    scores.browOuterUpLeft ?? 0,
    scores.browOuterUpRight ?? 0
  );

  const leftWink = blinkLeft > 0.58 && blinkRight < 0.25;
  const rightWink = blinkRight > 0.58 && blinkLeft < 0.25;

  if (leftWink || rightWink) {
    return { key: "Wink", score: Math.max(blinkLeft, blinkRight) };
  }

  const smileScore = (smileLeft + smileRight) / 2;
  if (smileScore > 0.52 && jawOpen < 0.72) {
    return { key: "Smile", score: smileScore };
  }

  const surpriseScore = jawOpen * 0.72 + Math.max(browInnerUp, browOuterUp) * 0.28;
  if (jawOpen > 0.48 && Math.max(browInnerUp, browOuterUp) > 0.16) {
    return { key: "Shocked", score: surpriseScore };
  }

  return null;
}

async function createVisionTasks() {
  const vision = await FilesetResolver.forVisionTasks(WASM_PATH);

  const createGestureRecognizer = (delegate) =>
    GestureRecognizer.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: GESTURE_MODEL,
        ...(delegate ? { delegate } : {}),
      },
      runningMode: "VIDEO",
      numHands: 1,
      minHandDetectionConfidence: 0.58,
      minHandPresenceConfidence: 0.58,
      minTrackingConfidence: 0.55,
      cannedGesturesClassifierOptions: {
        scoreThreshold: 0.62,
      },
    });

  const createFaceLandmarker = (delegate) =>
    FaceLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: FACE_MODEL,
        ...(delegate ? { delegate } : {}),
      },
      runningMode: "VIDEO",
      numFaces: 1,
      outputFaceBlendshapes: true,
      minFaceDetectionConfidence: 0.55,
      minFacePresenceConfidence: 0.55,
      minTrackingConfidence: 0.52,
    });

  try {
    const [gestureRecognizer, faceLandmarker] = await Promise.all([
      createGestureRecognizer("GPU"),
      createFaceLandmarker("GPU"),
    ]);

    return { gestureRecognizer, faceLandmarker };
  } catch (gpuError) {
    console.warn("GPU MediaPipe setup failed. Retrying on CPU.", gpuError);

    const [gestureRecognizer, faceLandmarker] = await Promise.all([
      createGestureRecognizer(),
      createFaceLandmarker(),
    ]);

    return { gestureRecognizer, faceLandmarker };
  }
}

export default function MemeMirror() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const animationFrameRef = useRef(null);
  const gestureRecognizerRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const runningRef = useRef(false);
  const lastHandInferenceRef = useRef(0);
  const lastFaceInferenceRef = useRef(0);
  const candidateRef = useRef({ key: null, startedAt: 0 });
  const lastCommittedRef = useRef({ key: null, at: 0 });
  const latestHandRef = useRef(null);
  const latestFaceRef = useRef(null);

  const [phase, setPhase] = useState("intro");
  const [status, setStatus] = useState("Camera is waiting politely.");
  const [errorMessage, setErrorMessage] = useState("");
  const [activeReactionKey, setActiveReactionKey] = useState(null);
  const [candidateKey, setCandidateKey] = useState(null);
  const [unlockedKeys, setUnlockedKeys] = useState([]);

  const activeReaction = activeReactionKey
    ? memeMirrorReactionMap[activeReactionKey]
    : null;

  const unlockedSet = useMemo(() => new Set(unlockedKeys), [unlockedKeys]);
  const completed = unlockedKeys.length === memeMirrorReactions.length;

  const commitReaction = useCallback((key) => {
    const now = performance.now();
    const previous = lastCommittedRef.current;

    if (
      previous.key === key &&
      now - previous.at < REACTION_COOLDOWN_MS
    ) {
      return;
    }

    lastCommittedRef.current = { key, at: now };
    setActiveReactionKey(key);
    setUnlockedKeys((current) =>
      current.includes(key) ? current : [...current, key]
    );
  }, []);

  const considerReaction = useCallback(
    (detection, now) => {
      const key = detection?.key ?? null;

      if (!key || !memeMirrorReactionMap[key]) {
        candidateRef.current = { key: null, startedAt: 0 };
        setCandidateKey(null);
        return;
      }

      const currentCandidate = candidateRef.current;

      if (currentCandidate.key !== key) {
        candidateRef.current = { key, startedAt: now };
        setCandidateKey(key);
        return;
      }

      const holdMs = key === "Smile" || key === "Shocked" || key === "Wink"
        ? FACE_HOLD_MS
        : HAND_HOLD_MS;

      if (now - currentCandidate.startedAt >= holdMs) {
        commitReaction(key);
        candidateRef.current = { key: null, startedAt: 0 };
        setCandidateKey(null);
      }
    },
    [commitReaction]
  );

  const stopCamera = useCallback(() => {
    runningRef.current = false;

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    candidateRef.current = { key: null, startedAt: 0 };
    setCandidateKey(null);
    setPhase("intro");
    setStatus("Camera stopped. Nothing was recorded.");
  }, []);

  const runDetectionLoop = useCallback(() => {
    if (!runningRef.current) return;

    const video = videoRef.current;
    const now = performance.now();

    if (video && video.readyState >= 2) {
      try {
        if (now - lastHandInferenceRef.current >= HAND_INTERVAL_MS) {
          const handResult = gestureRecognizerRef.current?.recognizeForVideo(
            video,
            now
          );

          const handCategory = handResult?.gestures?.[0]?.[0];
          latestHandRef.current =
            handCategory && handCategory.categoryName !== "None"
              ? {
                  key: handCategory.categoryName,
                  score: handCategory.score,
                  at: now,
                }
              : null;

          lastHandInferenceRef.current = now;
        }

        if (now - lastFaceInferenceRef.current >= FACE_INTERVAL_MS) {
          const faceResult = faceLandmarkerRef.current?.detectForVideo(video, now);
          const facialReaction = inferFacialReaction(faceResult);
          latestFaceRef.current = facialReaction
            ? { ...facialReaction, at: now }
            : null;
          lastFaceInferenceRef.current = now;
        }

        const freshHand =
          latestHandRef.current && now - latestHandRef.current.at < 300
            ? latestHandRef.current
            : null;
        const freshFace =
          latestFaceRef.current && now - latestFaceRef.current.at < 350
            ? latestFaceRef.current
            : null;

        const detection = freshHand ?? freshFace;
        considerReaction(detection, now);

        if (detection) {
          const reaction = memeMirrorReactionMap[detection.key];
          setStatus(
            `${reaction?.label ?? detection.key} detected · hold it for a moment`
          );
        } else {
          setStatus("Try one of the ten reactions below.");
        }
      } catch (error) {
        console.error("Meme Mirror detection error", error);
        setStatus("The detector blinked. Keep posing—it will retry.");
      }
    }

    animationFrameRef.current = requestAnimationFrame(runDetectionLoop);
  }, [considerReaction]);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMessage(
        "This browser cannot open the camera. Try the latest Chrome, Edge, or Safari."
      );
      setPhase("error");
      return;
    }

    setErrorMessage("");
    setPhase("loading");
    setStatus("Loading the tiny reaction detective…");

    try {
      if (!gestureRecognizerRef.current || !faceLandmarkerRef.current) {
        const { gestureRecognizer, faceLandmarker } = await createVisionTasks();
        gestureRecognizerRef.current = gestureRecognizer;
        faceLandmarkerRef.current = faceLandmarker;
      }

      setStatus("Asking the browser for camera permission…");

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });

      streamRef.current = stream;

      if (!videoRef.current) {
        throw new Error("Camera preview could not be prepared.");
      }

      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      runningRef.current = true;
      lastHandInferenceRef.current = 0;
      lastFaceInferenceRef.current = 0;
      latestHandRef.current = null;
      latestFaceRef.current = null;
      setPhase("live");
      setStatus("Try one of the ten reactions below.");
      animationFrameRef.current = requestAnimationFrame(runDetectionLoop);
    } catch (error) {
      console.error("Could not start Meme Mirror", error);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;

      const permissionDenied =
        error?.name === "NotAllowedError" || error?.name === "PermissionDeniedError";

      setErrorMessage(
        permissionDenied
          ? "Camera permission was blocked. Allow camera access for this site, then press Try again."
          : "The camera or reaction models could not start. Check your internet connection and try again."
      );
      setPhase("error");
      setStatus("The reaction detective is temporarily confused.");
    }
  }, [runDetectionLoop]);

  useEffect(() => {
    return () => {
      runningRef.current = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
      gestureRecognizerRef.current?.close?.();
      faceLandmarkerRef.current?.close?.();
    };
  }, []);

  return (
    <BirthdayGate>
      <main className="meme-mirror-page">
        <div className="meme-mirror-shell">
          <header className="meme-mirror-header">
            <Link className="meme-mirror-back" to="/surprise-room">
              ← birthday room
            </Link>

            <p className="meme-mirror-eyebrow">one last unserious surprise</p>
            <h1>Vanilla Meme Mirror</h1>
            <p>
              Ten reactions. Ten questionable diagnoses. One camera that keeps
              everything inside your browser.
            </p>
          </header>

          {phase === "intro" && (
            <section className="meme-mirror-intro">
              <div className="meme-mirror-intro-icon" aria-hidden="true">
                📸
              </div>
              <h2>Your expressions have been diagnosed by the internet.</h2>
              <p>
                The camera is used only for live detection. This page does not
                record, save, or upload photos or video.
              </p>
              <button className="meme-primary-btn" onClick={startCamera}>
                Start the diagnosis
              </button>
              <span>Best used with your face and one hand clearly visible.</span>
            </section>
          )}

          {phase === "loading" && (
            <section className="meme-mirror-loading" aria-live="polite">
              <div className="meme-loader" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <h2>Preparing the meme laboratory…</h2>
              <p>{status}</p>
            </section>
          )}

          {phase === "error" && (
            <section className="meme-mirror-error" role="alert">
              <span aria-hidden="true">🙀</span>
              <h2>The camera refused to participate</h2>
              <p>{errorMessage}</p>
              <button className="meme-primary-btn" onClick={startCamera}>
                Try again
              </button>
            </section>
          )}

          {(phase === "live" || phase === "loading") && (
            <section
              className={`meme-mirror-stage ${
                phase === "loading" ? "is-loading" : ""
              }`}
            >
              <article className="meme-reaction-panel" aria-live="polite">
                {activeReaction ? (
                  <div className="meme-reaction-content" key={activeReaction.key}>
                    <img
                      src={activeReaction.image}
                      alt={`Funny reaction illustration for ${activeReaction.label}`}
                    />
                    <div className="meme-reaction-copy">
                      <span>{activeReaction.emoji} reaction detected</span>
                      <h2>{activeReaction.title}</h2>
                      <p>{activeReaction.message}</p>
                    </div>
                  </div>
                ) : (
                  <div className="meme-reaction-empty">
                    <div aria-hidden="true">🐹</div>
                    <h2>Your meme will appear here</h2>
                    <p>Choose a pose from the reaction collection below.</p>
                  </div>
                )}
              </article>

              <article className="meme-camera-panel">
                <div className="meme-camera-frame">
                  <video ref={videoRef} muted playsInline />
                  <div className="meme-camera-glow" aria-hidden="true" />
                  <div className="meme-live-pill">
                    <i /> LIVE · NOTHING RECORDED
                  </div>
                  {candidateKey && (
                    <div className="meme-hold-pill">
                      Hold {memeMirrorReactionMap[candidateKey]?.emoji}
                    </div>
                  )}
                </div>

                <div className="meme-camera-status">
                  <span>{status}</span>
                  <button onClick={stopCamera}>Stop camera</button>
                </div>
              </article>
            </section>
          )}

          <section className="meme-progress-section">
            <div className="meme-progress-heading">
              <div>
                <p>Vanilla Reaction Challenge</p>
                <h2>{unlockedKeys.length} / {memeMirrorReactions.length} discovered</h2>
              </div>
              <div
                className="meme-progress-ring"
                style={{
                  "--meme-progress": `${
                    (unlockedKeys.length / memeMirrorReactions.length) * 360
                  }deg`,
                }}
                aria-label={`${unlockedKeys.length} of ${memeMirrorReactions.length} reactions discovered`}
              >
                <span>{unlockedKeys.length}</span>
              </div>
            </div>

            <div className="meme-reaction-grid">
              {memeMirrorReactions.map((reaction) => {
                const unlocked = unlockedSet.has(reaction.key);
                return (
                  <article
                    key={reaction.key}
                    className={`meme-reaction-chip ${unlocked ? "is-unlocked" : ""}`}
                  >
                    <span>{unlocked ? reaction.emoji : "?"}</span>
                    <div>
                      <strong>{unlocked ? reaction.label : "Undiscovered"}</strong>
                      <small>{reaction.prompt}</small>
                    </div>
                    <i aria-hidden="true">{unlocked ? "✓" : "○"}</i>
                  </article>
                );
              })}
            </div>
          </section>

          {completed && (
            <section className="meme-complete-card" aria-live="polite">
              <span aria-hidden="true">🏆</span>
              <p>diagnosis complete</p>
              <h2>100% Vanilla Tequila</h2>
              <div>
                <span>Soft-hearted: dangerously high</span>
                <span>Drama levels: season-finale worthy</span>
                <span>Normal behaviour: unavailable</span>
                <span>Actual tequila: legally unconfirmed</span>
              </div>
              <p className="meme-complete-note">
                Your real final message for her will replace this temporary ending.
              </p>
            </section>
          )}
        </div>
      </main>
    </BirthdayGate>
  );
}
