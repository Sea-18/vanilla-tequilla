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
const COMBO_HOLD_MS = 560;
const CUSTOM_POSE_HOLD_MS = 470;
const TONGUE_HOLD_MS = 300;
const HAND_INTERVAL_MS = 90;
const FACE_INTERVAL_MS = 130;
const REACTION_COOLDOWN_MS = 900;

const FACIAL_REACTION_KEYS = new Set([
  "Smile",
  "Shocked",
  "Wink",
  "Kiss",
  "TongueOut",
  "EyesClosed",
  "RaisedBrows",
  "Pout",
]);

const COMBO_REACTION_KEYS = new Set([
  "VictorySmile",
  "ThumbUpSmile",
  "OpenPalmShocked",
]);

const CUSTOM_POSE_KEYS = new Set([
  "RockOn",
  "FingerBiting",
  "HeartHands",
]);

const COMBO_REACTION_MAP = {
  "Victory+Smile": "VictorySmile",
  "Thumb_Up+Smile": "ThumbUpSmile",
  "Open_Palm+Shocked": "OpenPalmShocked",
};

function blendshapeMap(faceResult) {
  const categories = faceResult?.faceBlendshapes?.[0]?.categories ?? [];

  return Object.fromEntries(
    categories.map((category) => [category.categoryName, category.score])
  );
}

function landmarkDistance(firstPoint, secondPoint) {
  if (!firstPoint || !secondPoint) return Infinity;

  return Math.hypot(
    firstPoint.x - secondPoint.x,
    firstPoint.y - secondPoint.y
  );
}

function averageLandmark(points) {
  const validPoints = points.filter(Boolean);

  if (!validPoints.length) return null;

  const total = validPoints.reduce(
    (sum, point) => ({
      x: sum.x + point.x,
      y: sum.y + point.y,
    }),
    { x: 0, y: 0 }
  );

  return {
    x: total.x / validPoints.length,
    y: total.y / validPoints.length,
  };
}

function isFingerExtended(hand, tipIndex, pipIndex, mcpIndex) {
  const wrist = hand?.[0];
  const tip = hand?.[tipIndex];
  const pip = hand?.[pipIndex];
  const mcp = hand?.[mcpIndex];

  if (!wrist || !tip || !pip || !mcp) return false;

  const tipFromWrist = landmarkDistance(wrist, tip);
  const pipFromWrist = landmarkDistance(wrist, pip);
  const tipFromMcp = landmarkDistance(mcp, tip);
  const pipFromMcp = landmarkDistance(mcp, pip);

  return (
    tipFromWrist > pipFromWrist * 1.04 &&
    tipFromMcp > pipFromMcp * 1.22
  );
}

function isFingerFolded(hand, tipIndex, pipIndex, mcpIndex) {
  const wrist = hand?.[0];
  const tip = hand?.[tipIndex];
  const pip = hand?.[pipIndex];
  const mcp = hand?.[mcpIndex];

  if (!wrist || !tip || !pip || !mcp) return false;

  const tipFromWrist = landmarkDistance(wrist, tip);
  const pipFromWrist = landmarkDistance(wrist, pip);
  const tipFromMcp = landmarkDistance(mcp, tip);
  const pipFromMcp = landmarkDistance(mcp, pip);

  return (
    tipFromWrist < pipFromWrist * 1.14 ||
    tipFromMcp < pipFromMcp * 1.2
  );
}

function detectRockOnHand(hand) {
  if (!hand) return false;

  const indexExtended = isFingerExtended(hand, 8, 6, 5);
  const middleFolded = isFingerFolded(hand, 12, 10, 9);
  const ringFolded = isFingerFolded(hand, 16, 14, 13);
  const pinkyExtended = isFingerExtended(hand, 20, 18, 17);

  // The thumb can be folded across the palm or slightly open.
  // Ignoring its exact position makes the sign much easier to trigger.
  return indexExtended && middleFolded && ringFolded && pinkyExtended;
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
  const eyeWide = Math.max(
    scores.eyeWideLeft ?? 0,
    scores.eyeWideRight ?? 0
  );
  const mouthPucker = scores.mouthPucker ?? 0;
  const tongueOut = scores.tongueOut ?? 0;
  const frownScore =
    ((scores.mouthFrownLeft ?? 0) + (scores.mouthFrownRight ?? 0)) / 2;

  const leftWink = blinkLeft > 0.6 && blinkRight < 0.28;
  const rightWink = blinkRight > 0.6 && blinkLeft < 0.28;

  if (leftWink || rightWink) {
    return { key: "Wink", score: Math.max(blinkLeft, blinkRight) };
  }

  const eyesClosedScore = (blinkLeft + blinkRight) / 2;
  if (blinkLeft > 0.67 && blinkRight > 0.67) {
    return { key: "EyesClosed", score: eyesClosedScore };
  }

  // Kept deliberately lenient because tongueOut is often a low score.
  if (tongueOut > 0.1 && jawOpen > 0.08 && mouthPucker < 0.7) {
    return {
      key: "TongueOut",
      score: Math.min(1, tongueOut * 2.1 + jawOpen * 0.22),
    };
  }

  if (mouthPucker > 0.52 && jawOpen < 0.32) {
    return { key: "Kiss", score: mouthPucker };
  }

  const smileScore = (smileLeft + smileRight) / 2;
  if (smileScore > 0.52 && jawOpen < 0.72) {
    return { key: "Smile", score: smileScore };
  }

  const raisedBrowScore = Math.max(browInnerUp, browOuterUp);
  const surpriseScore = jawOpen * 0.72 + raisedBrowScore * 0.28;
  if (jawOpen > 0.48 && raisedBrowScore > 0.16) {
    return { key: "Shocked", score: surpriseScore };
  }

  if (frownScore > 0.28 && smileScore < 0.2 && jawOpen < 0.38) {
    return { key: "Pout", score: frownScore };
  }

  if (raisedBrowScore > 0.38 && eyeWide > 0.12 && jawOpen < 0.36) {
    return { key: "RaisedBrows", score: raisedBrowScore };
  }

  return null;
}

function inferCustomPose(handResult, faceResult) {
  const hands = handResult?.landmarks ?? [];

  // Heart made with both hands.
  if (hands.length >= 2) {
    const firstHand = hands[0];
    const secondHand = hands[1];

    const indexTipDistance = landmarkDistance(firstHand[8], secondHand[8]);
    const thumbTipDistance = landmarkDistance(firstHand[4], secondHand[4]);
    const wristDistance = landmarkDistance(firstHand[0], secondHand[0]);

    const palmsSeparated = wristDistance > 0.13;
    const indexTipsClose = indexTipDistance < 0.16;
    const thumbTipsClose = thumbTipDistance < 0.16;

    if (palmsSeparated && indexTipsClose && thumbTipsClose) {
      return {
        key: "HeartHands",
        score: Math.max(
          0.72,
          1 - Math.max(indexTipDistance, thumbTipDistance) / 0.2
        ),
      };
    }
  }

  // Rock-on sign: index and pinky raised, middle and ring folded.
  for (const hand of hands) {
    if (detectRockOnHand(hand)) {
      return {
        key: "RockOn",
        score: 0.94,
      };
    }
  }

  // Finger positioned close to the lips.
  const faceLandmarks = faceResult?.faceLandmarks?.[0];

  if (!faceLandmarks || !hands.length) return null;

  const mouthCenter = averageLandmark([
    faceLandmarks[13],
    faceLandmarks[14],
    faceLandmarks[61],
    faceLandmarks[291],
  ]);

  const faceWidth = landmarkDistance(faceLandmarks[234], faceLandmarks[454]);

  if (!mouthCenter || !Number.isFinite(faceWidth)) return null;

  const fingerTipIndexes = [4, 8, 12, 16, 20];
  let closestFingerDistance = Infinity;

  hands.forEach((hand) => {
    fingerTipIndexes.forEach((fingerIndex) => {
      closestFingerDistance = Math.min(
        closestFingerDistance,
        landmarkDistance(hand[fingerIndex], mouthCenter)
      );
    });
  });

  const scores = blendshapeMap(faceResult);
  const jawOpen = scores.jawOpen ?? 0;
  const fingerNearMouth = closestFingerDistance < faceWidth * 0.25;
  const mouthReady = jawOpen > 0.035 && jawOpen < 0.65;

  if (fingerNearMouth && mouthReady) {
    return {
      key: "FingerBiting",
      score: Math.max(
        0.7,
        1 - closestFingerDistance / (faceWidth * 0.25)
      ),
    };
  }

  return null;
}

function combineDetections(handDetection, faceDetection) {
  if (handDetection && faceDetection) {
    const comboKey =
      COMBO_REACTION_MAP[`${handDetection.key}+${faceDetection.key}`];

    if (comboKey) {
      return {
        key: comboKey,
        score: Math.min(handDetection.score ?? 1, faceDetection.score ?? 1),
      };
    }
  }

  return handDetection ?? faceDetection ?? null;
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
      numHands: 2,
      minHandDetectionConfidence: 0.55,
      minHandPresenceConfidence: 0.55,
      minTrackingConfidence: 0.52,
      cannedGesturesClassifierOptions: {
        scoreThreshold: 0.6,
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
  const latestHandResultRef = useRef(null);
  const latestFaceResultRef = useRef(null);

  const [phase, setPhase] = useState("intro");
  const [status, setStatus] = useState("Camera is waiting politely.");
  const [errorMessage, setErrorMessage] = useState("");
  const [activeReactionKey, setActiveReactionKey] = useState(null);
  const [candidateKey, setCandidateKey] = useState(null);
  const [unlockedKeys, setUnlockedKeys] = useState([]);

  const activeReaction = activeReactionKey
    ? memeMirrorReactionMap[activeReactionKey]
    : null;

  const activeReactionIsVideo = Boolean(
    activeReaction &&
      (activeReaction.mediaType === "video" ||
        /\.mp4(?:$|\?)/i.test(activeReaction.image ?? ""))
  );

  const unlockedSet = useMemo(() => new Set(unlockedKeys), [unlockedKeys]);
  const completed = unlockedKeys.length === memeMirrorReactions.length;

  const commitReaction = useCallback((key) => {
    const now = performance.now();
    const previous = lastCommittedRef.current;

    if (previous.key === key && now - previous.at < REACTION_COOLDOWN_MS) {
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

      const holdMs =
        key === "TongueOut"
          ? TONGUE_HOLD_MS
          : CUSTOM_POSE_KEYS.has(key)
            ? CUSTOM_POSE_HOLD_MS
            : COMBO_REACTION_KEYS.has(key)
              ? COMBO_HOLD_MS
              : FACIAL_REACTION_KEYS.has(key)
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

          latestHandResultRef.current = handResult
            ? { result: handResult, at: now }
            : null;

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
          const faceResult =
            faceLandmarkerRef.current?.detectForVideo(video, now);

          latestFaceResultRef.current = faceResult
            ? { result: faceResult, at: now }
            : null;

          const facialReaction = inferFacialReaction(faceResult);
          latestFaceRef.current = facialReaction
            ? { ...facialReaction, at: now }
            : null;

          lastFaceInferenceRef.current = now;
        }

        const freshHand =
          latestHandRef.current && now - latestHandRef.current.at < 320
            ? latestHandRef.current
            : null;

        const freshFace =
          latestFaceRef.current && now - latestFaceRef.current.at < 420
            ? latestFaceRef.current
            : null;

        const freshHandResult =
          latestHandResultRef.current &&
          now - latestHandResultRef.current.at < 380
            ? latestHandResultRef.current.result
            : null;

        const freshFaceResult =
          latestFaceResultRef.current &&
          now - latestFaceResultRef.current.at < 480
            ? latestFaceResultRef.current.result
            : null;

        const customPose = inferCustomPose(freshHandResult, freshFaceResult);
        const detection =
          customPose ?? combineDetections(freshHand, freshFace);

        considerReaction(detection, now);

        if (detection) {
          const reaction = memeMirrorReactionMap[detection.key];
          setStatus(
            `${reaction?.label ?? detection.key} detected · hold it for a moment`
          );
        } else {
          setStatus("Try one of the twenty reactions below.");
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
      latestHandResultRef.current = null;
      latestFaceResultRef.current = null;
      setPhase("live");
      setStatus("Try one of the twenty reactions below.");
      animationFrameRef.current = requestAnimationFrame(runDetectionLoop);
    } catch (error) {
      console.error("Could not start Meme Mirror", error);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;

      const permissionDenied =
        error?.name === "NotAllowedError" ||
        error?.name === "PermissionDeniedError";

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
              Twenty reactions. Twenty questionable diagnoses. One camera that
              keeps everything inside your browser.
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
              <span>Best used with your face and both hands clearly visible.</span>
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
              <article
                className="meme-reaction-panel"
                aria-live="polite"
                style={{
                  height: "clamp(520px, 64vh, 680px)",
                  minHeight: "520px",
                  overflow: "hidden",
                }}
              >
                {activeReaction ? (
                  <div
                    className="meme-reaction-content"
                    key={activeReaction.key}
                    style={{
                      display: "grid",
                      gridTemplateRows: "minmax(0, 9fr) minmax(58px, 1fr)",
                      width: "100%",
                      height: "100%",
                      minHeight: 0,
                    }}
                  >
                    {activeReactionIsVideo ? (
                      <video
                        key={activeReaction.image}
                        src={activeReaction.image}
                        aria-label={`Meme for ${activeReaction.label}`}
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          minHeight: 0,
                          maxHeight: "none",
                          objectFit: "contain",
                          background: "#050d0a",
                        }}
                      />
                    ) : (
                      <img
                        src={activeReaction.image}
                        alt={`Meme for ${activeReaction.label}`}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          minHeight: 0,
                          maxHeight: "none",
                          objectFit: "contain",
                          background: "#050d0a",
                        }}
                      />
                    )}

                    <div
                      className="meme-reaction-copy"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        minHeight: 0,
                        padding: "7px 15px 9px",
                        overflow: "hidden",
                      }}
                    >
                      <span style={{ fontSize: "0.58rem" }}>
                        {activeReaction.emoji} reaction detected
                      </span>
                      <h2
                        style={{
                          margin: "3px 0 0",
                          fontSize: "clamp(0.95rem, 1.7vw, 1.18rem)",
                          lineHeight: 1.14,
                        }}
                      >
                        {activeReaction.title}
                      </h2>
                      {activeReaction.message && (
                        <p
                          style={{
                            margin: "3px 0 0",
                            fontSize: "0.74rem",
                            lineHeight: 1.3,
                          }}
                        >
                          {activeReaction.message}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="meme-reaction-empty">
                    <div aria-hidden="true">🎭</div>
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
                <h2>
                  {unlockedKeys.length} / {memeMirrorReactions.length} discovered
                </h2>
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
                    className={`meme-reaction-chip ${
                      unlocked ? "is-unlocked" : ""
                    }`}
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
                You found every reaction. The internet regrets giving you this
                much power.
              </p>
            </section>
          )}
        </div>
      </main>
    </BirthdayGate>
  );
}