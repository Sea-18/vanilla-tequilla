import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  FaceLandmarker,
  FilesetResolver,
  GestureRecognizer,
} from "@mediapipe/tasks-vision";
import {
  memeMirrorReactionMap,
  memeMirrorReactions,
} from "../data/memeMirrorReactions";
import useBirthdayJourney from "../hooks/useBirthdayJourney";
import "../styles/memeMirror.css";
import "../styles/memeMirrorAccuracy.css";

const WASM_PATH = "/meme-mirror/mediapipe/wasm";
const GESTURE_MODEL =
  "https://storage.googleapis.com/mediapipe-tasks/gesture_recognizer/gesture_recognizer.task";
const FACE_MODEL =
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";

// Faster response without committing one-frame mistakes.
const HAND_HOLD_MS = 240;
const FACE_HOLD_MS = 390;
const WINK_HOLD_MS = 180;
const COMBO_HOLD_MS = 300;
const CUSTOM_POSE_HOLD_MS = 310;
const TONGUE_HOLD_MS = 520;
const KISS_HOLD_MS = 560;
const POUT_HOLD_MS = 560;
const HAND_INTERVAL_MS = 62;
const FACE_INTERVAL_MS = 78;
const REACTION_COOLDOWN_MS = 680;
const REACTION_SWITCH_LOCK_MS = 1250;
const CANDIDATE_GRACE_MS = 190;
const HIGH_CONFIDENCE_SCORE = 0.86;
const MEDIUM_CONFIDENCE_SCORE = 0.72;
const CALIBRATION_SAMPLE_TARGET = 24;
const CALIBRATION_MAX_MS = 2300;

const BONUS_UNLOCK_COUNT = 16;

const BONUS_CLIPS = [
  {
    key: "birthday-party-dance",
    emoji: "💃",
    title: "U dancing at your birthday party",
    description: "Exclusive birthday footage obtained from questionable sources.",
    src: "/meme-mirror/bonus-clips/birthday-party-dance.mp4?v=3",
  },
  {
    key: "last-30-mins-mood",
    emoji: "😭",
    title: "Your mood for the last 30 mins",
    description: "A completely accurate emotional reconstruction.",
    src: "/meme-mirror/bonus-clips/last-30-mins-mood.mp4?v=3",
  },
];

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

function eyeOpenRatio(
  landmarks,
  outerIndex,
  innerIndex,
  upperIndexes,
  lowerIndexes
) {
  if (!landmarks) return null;

  const eyeWidth = landmarkDistance(
    landmarks[outerIndex],
    landmarks[innerIndex]
  );

  if (!Number.isFinite(eyeWidth) || eyeWidth <= 0.0001) {
    return null;
  }

  const verticalDistances = upperIndexes.map((upperIndex, index) =>
    landmarkDistance(
      landmarks[upperIndex],
      landmarks[lowerIndexes[index]]
    )
  );

  const validDistances = verticalDistances.filter(Number.isFinite);

  if (!validDistances.length) return null;

  const averageHeight =
    validDistances.reduce((sum, distance) => sum + distance, 0) /
    validDistances.length;

  return averageHeight / eyeWidth;
}

function averageLandmarkY(landmarks, indexes) {
  if (!landmarks) return null;

  const points = indexes
    .map((index) => landmarks[index])
    .filter(Boolean);

  if (!points.length) return null;

  return (
    points.reduce((sum, point) => sum + point.y, 0) /
    points.length
  );
}

function mouthOpenRatio(landmarks) {
  if (!landmarks) return null;

  const mouthWidth = landmarkDistance(
    landmarks[61],
    landmarks[291]
  );
  const innerLipGap = landmarkDistance(
    landmarks[13],
    landmarks[14]
  );

  if (
    !Number.isFinite(mouthWidth) ||
    mouthWidth <= 0.0001 ||
    !Number.isFinite(innerLipGap)
  ) {
    return null;
  }

  return innerLipGap / mouthWidth;
}

function browEyeGapRatio(
  landmarks,
  browIndexes,
  upperEyeIndexes
) {
  if (!landmarks) return null;

  const faceWidth = landmarkDistance(
    landmarks[234],
    landmarks[454]
  );
  const browY = averageLandmarkY(landmarks, browIndexes);
  const eyeY = averageLandmarkY(
    landmarks,
    upperEyeIndexes
  );

  if (
    !Number.isFinite(faceWidth) ||
    faceWidth <= 0.0001 ||
    !Number.isFinite(browY) ||
    !Number.isFinite(eyeY)
  ) {
    return null;
  }

  return (eyeY - browY) / faceWidth;
}

function faceGeometryMetrics(faceResult) {
  const landmarks = faceResult?.faceLandmarks?.[0];

  if (!landmarks) return {};

  return {
    __leftEyeOpenRatio: eyeOpenRatio(
      landmarks,
      33,
      133,
      [159, 158],
      [145, 153]
    ),
    __rightEyeOpenRatio: eyeOpenRatio(
      landmarks,
      362,
      263,
      [386, 385],
      [374, 380]
    ),
    __mouthOpenRatio: mouthOpenRatio(landmarks),
    __leftBrowGapRatio: browEyeGapRatio(
      landmarks,
      [70, 63, 105, 66, 107],
      [159, 158, 157]
    ),
    __rightBrowGapRatio: browEyeGapRatio(
      landmarks,
      [336, 296, 334, 293, 300],
      [386, 385, 384]
    ),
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

function smoothBlendshapeScores(scores, previousScores) {
  const nextScores = { ...previousScores };
  const alpha = 0.38;

  Object.entries(scores).forEach(([key, value]) => {
    const previous = previousScores[key] ?? value;
    nextScores[key] = previous + (value - previous) * alpha;
  });

  return nextScores;
}

function createFaceBaselineState() {
  return {
    ready: false,
    startedAt: 0,
    count: 0,
    sums: {},
    sampleCounts: {},
    values: {},
  };
}

function addFaceBaselineSample(
  state,
  scores,
  geometryMetrics,
  now
) {
  if (!state.startedAt) state.startedAt = now;

  const trackedKeys = [
    "eyeBlinkLeft",
    "eyeBlinkRight",
    "eyeWideLeft",
    "eyeWideRight",
    "eyeSquintLeft",
    "eyeSquintRight",
    "mouthSmileLeft",
    "mouthSmileRight",
    "mouthFrownLeft",
    "mouthFrownRight",
    "mouthPucker",
    "mouthFunnel",
    "mouthShrugLower",
    "mouthPressLeft",
    "mouthPressRight",
    "mouthLowerDownLeft",
    "mouthLowerDownRight",
    "jawOpen",
    "browInnerUp",
    "browOuterUpLeft",
    "browOuterUpRight",
    "tongueOut",
    "__leftEyeOpenRatio",
    "__rightEyeOpenRatio",
    "__mouthOpenRatio",
    "__leftBrowGapRatio",
    "__rightBrowGapRatio",
  ];

  const allMetrics = {
    ...scores,
    ...geometryMetrics,
  };

  trackedKeys.forEach((key) => {
    const value = allMetrics[key];

    if (!Number.isFinite(value)) return;

    state.sums[key] = (state.sums[key] ?? 0) + value;
    state.sampleCounts[key] =
      (state.sampleCounts[key] ?? 0) + 1;
  });

  state.count += 1;

  if (
    state.count >= CALIBRATION_SAMPLE_TARGET ||
    now - state.startedAt >= CALIBRATION_MAX_MS
  ) {
    state.values = Object.fromEntries(
      trackedKeys.map((key) => [
        key,
        (state.sums[key] ?? 0) /
          Math.max(1, state.sampleCounts[key] ?? 0),
      ])
    );
    state.ready = true;
  }

  return state;
}

function inferFacialReaction(faceResult, smoothedScores, baseline = {}) {
  const scores = smoothedScores ?? blendshapeMap(faceResult);

  if (!Object.keys(scores).length) return null;

  const raw = (key) => scores[key] ?? 0;
  const base = (key) => baseline[key] ?? 0;
  const rise = (key) => Math.max(0, raw(key) - base(key));

  const blinkLeft = raw("eyeBlinkLeft");
  const blinkRight = raw("eyeBlinkRight");
  const blinkLeftRise = rise("eyeBlinkLeft");
  const blinkRightRise = rise("eyeBlinkRight");
  const smileLeftRise = rise("mouthSmileLeft");
  const smileRightRise = rise("mouthSmileRight");
  const smileScore = (smileLeftRise + smileRightRise) / 2;
  const jawOpen = raw("jawOpen");
  const jawOpenRise = rise("jawOpen");
  const browInnerRise = rise("browInnerUp");
  const browOuterRise = Math.max(
    rise("browOuterUpLeft"),
    rise("browOuterUpRight")
  );

  const geometryMetrics = faceGeometryMetrics(faceResult);
  const leftBrowGapRise = Math.max(
    0,
    (geometryMetrics.__leftBrowGapRatio ?? 0) -
      base("__leftBrowGapRatio")
  );
  const rightBrowGapRise = Math.max(
    0,
    (geometryMetrics.__rightBrowGapRatio ?? 0) -
      base("__rightBrowGapRatio")
  );
  const browGeometryScore =
    Math.max(leftBrowGapRise, rightBrowGapRise) * 7.2;
  const raisedBrowScore = Math.max(
    browInnerRise,
    browOuterRise,
    browGeometryScore
  );
  const eyeWideRise = Math.max(
    rise("eyeWideLeft"),
    rise("eyeWideRight")
  );
  const mouthPucker = raw("mouthPucker");
  const mouthPuckerRise = rise("mouthPucker");
  const mouthFunnelRise = rise("mouthFunnel");
  const tongueOut = raw("tongueOut");
  const tongueRise = rise("tongueOut");
  const frownScore =
    (rise("mouthFrownLeft") + rise("mouthFrownRight")) / 2;
  const mouthPressScore =
    (rise("mouthPressLeft") + rise("mouthPressRight")) / 2;
  const lowerLipScore = Math.max(
    rise("mouthShrugLower"),
    (rise("mouthLowerDownLeft") + rise("mouthLowerDownRight")) / 2
  );

  const squintLeftRise = rise("eyeSquintLeft");
  const squintRightRise = rise("eyeSquintRight");

  /*
    Winks are brief and the blendshape score differs a lot between webcams.
    Use both calibrated blendshapes and the actual eyelid landmark distance:
    one eye must close while the other remains visibly open.
  */
  const faceLandmarks = faceResult?.faceLandmarks?.[0];
  const leftEyeRatio =
    geometryMetrics.__leftEyeOpenRatio ??
    eyeOpenRatio(
      faceLandmarks,
      33,
      133,
      [159, 158],
      [145, 153]
    );
  const rightEyeRatio =
    geometryMetrics.__rightEyeOpenRatio ??
    eyeOpenRatio(
      faceLandmarks,
      362,
      263,
      [386, 385],
      [374, 380]
    );

  const baselineLeftEyeRatio = base(
    "__leftEyeOpenRatio"
  );
  const baselineRightEyeRatio = base(
    "__rightEyeOpenRatio"
  );
  const leftEyeDrop = Math.max(
    0,
    baselineLeftEyeRatio - (leftEyeRatio ?? baselineLeftEyeRatio)
  );
  const rightEyeDrop = Math.max(
    0,
    baselineRightEyeRatio -
      (rightEyeRatio ?? baselineRightEyeRatio)
  );

  const ratiosAvailable =
    Number.isFinite(leftEyeRatio) &&
    Number.isFinite(rightEyeRatio);

  const leftGeometryWink =
    ratiosAvailable &&
    ((leftEyeRatio < 0.12 &&
      rightEyeRatio > 0.137 &&
      rightEyeRatio > leftEyeRatio * 1.38) ||
      (leftEyeDrop > 0.022 &&
        rightEyeDrop < 0.016 &&
        rightEyeRatio > leftEyeRatio * 1.3));
  const rightGeometryWink =
    ratiosAvailable &&
    ((rightEyeRatio < 0.12 &&
      leftEyeRatio > 0.137 &&
      leftEyeRatio > rightEyeRatio * 1.38) ||
      (rightEyeDrop > 0.022 &&
        leftEyeDrop < 0.016 &&
        leftEyeRatio > rightEyeRatio * 1.3));

  const leftBlendshapeWink =
    ((blinkLeftRise > 0.16 &&
      blinkLeft > Math.max(0.34, base("eyeBlinkLeft") + 0.13)) ||
      (blinkLeftRise > 0.105 && squintLeftRise > 0.075)) &&
    blinkRightRise < 0.17 &&
    blinkLeftRise > blinkRightRise + 0.09;

  const rightBlendshapeWink =
    ((blinkRightRise > 0.16 &&
      blinkRight > Math.max(0.34, base("eyeBlinkRight") + 0.13)) ||
      (blinkRightRise > 0.105 && squintRightRise > 0.075)) &&
    blinkLeftRise < 0.17 &&
    blinkRightRise > blinkLeftRise + 0.09;

  const leftWink =
    leftBlendshapeWink ||
    (leftGeometryWink &&
      blinkLeftRise > 0.07 &&
      blinkLeftRise > blinkRightRise + 0.045);
  const rightWink =
    rightBlendshapeWink ||
    (rightGeometryWink &&
      blinkRightRise > 0.07 &&
      blinkRightRise > blinkLeftRise + 0.045);

  if (leftWink || rightWink) {
    const blendshapeAsymmetry = Math.max(
      Math.abs(blinkLeftRise - blinkRightRise),
      Math.abs(blinkLeft - blinkRight)
    );

    const geometryAsymmetry = ratiosAvailable
      ? Math.abs(leftEyeRatio - rightEyeRatio) /
        Math.max(leftEyeRatio, rightEyeRatio, 0.001)
      : 0;

    return {
      key: "Wink",
      score: Math.min(
        1,
        0.58 +
          blendshapeAsymmetry * 0.75 +
          geometryAsymmetry * 0.42
      ),
    };
  }

  const eyesClosedRise = (blinkLeftRise + blinkRightRise) / 2;
  if (
    blinkLeft > Math.max(0.62, base("eyeBlinkLeft") + 0.43) &&
    blinkRight > Math.max(0.62, base("eyeBlinkRight") + 0.43)
  ) {
    return { key: "EyesClosed", score: eyesClosedRise };
  }

  /*
    Tongue scores are unusually weak on many laptop webcams. Use three
    increasingly forgiving routes:
    1. MediaPipe reports a clear tongue signal.
    2. It reports only a tiny tongue signal, but the calibrated mouth shape
       strongly agrees.
    3. A guarded geometry fallback handles cameras that report almost zero.

    Shock, smile and kiss safeguards stop a normal open mouth from stealing
    the tongue reaction.
  */
  const tongueSignal = Math.max(
    tongueRise,
    tongueOut * 0.9
  );
  const currentMouthOpenRatio =
    geometryMetrics.__mouthOpenRatio ?? 0;
  const baselineMouthOpenRatio = base(
    "__mouthOpenRatio"
  );
  const mouthGeometryRise = Math.max(
    0,
    currentMouthOpenRatio - baselineMouthOpenRatio
  );
  const calmUpperFace =
    raisedBrowScore < 0.23 && eyeWideRise < 0.14;
  const relaxedLips =
    mouthPuckerRise < 0.17 && mouthFunnelRise < 0.2;
  const notSmiling = smileScore < 0.17;
  const mouthClearlyOpen =
    jawOpenRise > 0.075 || mouthGeometryRise > 0.026;

  const directTongueDetection =
    tongueSignal > 0.011 && mouthClearlyOpen;
  const weakSignalTongueDetection =
    tongueSignal > 0.0035 &&
    jawOpenRise > 0.095 &&
    currentMouthOpenRatio >
      Math.max(0.1, baselineMouthOpenRatio + 0.032);
  const geometryTongueFallback =
    tongueSignal > 0.0008 &&
    jawOpenRise > 0.16 &&
    jawOpenRise < 0.58 &&
    currentMouthOpenRatio >
      Math.max(0.145, baselineMouthOpenRatio + 0.07) &&
    lowerLipScore > 0.022;

  if (
    (directTongueDetection ||
      weakSignalTongueDetection ||
      geometryTongueFallback) &&
    calmUpperFace &&
    relaxedLips &&
    notSmiling
  ) {
    return {
      key: "TongueOut",
      score: Math.min(
        1,
        0.56 +
          tongueSignal * 7.5 +
          mouthGeometryRise * 2.2 +
          lowerLipScore * 0.35
      ),
    };
  }

  // Kiss must be a deliberate change from the user's calibrated neutral face.
  // This prevents a relaxed mouth from being treated as a kiss all the time.
  if (
    mouthPucker > 0.56 &&
    mouthPuckerRise > 0.24 &&
    mouthFunnelRise < 0.24 &&
    jawOpenRise < 0.17 &&
    smileScore < 0.14
  ) {
    return {
      key: "Kiss",
      score: Math.min(1, mouthPuckerRise * 1.9 + mouthPucker * 0.25),
    };
  }

  if (smileScore > 0.29 && jawOpenRise < 0.66) {
    return { key: "Smile", score: smileScore };
  }

  const surpriseScore = jawOpenRise * 0.7 + raisedBrowScore * 0.3;
  if (
    jawOpenRise > 0.31 &&
    raisedBrowScore > 0.12 &&
    eyeWideRise > 0.06
  ) {
    return { key: "Shocked", score: surpriseScore };
  }

  const sadScore =
    frownScore * 0.52 +
    browInnerRise * 0.25 +
    lowerLipScore * 0.15 +
    mouthPressScore * 0.08;

  if (
    ((frownScore > 0.16 && browInnerRise > 0.1) ||
      frownScore > 0.29) &&
    smileScore < 0.14 &&
    mouthPuckerRise < 0.22 &&
    jawOpenRise < 0.25
  ) {
    return { key: "Pout", score: Math.min(1, sadScore * 1.55) };
  }

  if (
    raisedBrowScore > 0.17 &&
    (eyeWideRise > 0.035 || browGeometryScore > 0.14) &&
    jawOpenRise < 0.14 &&
    currentMouthOpenRatio <
      Math.max(0.095, baselineMouthOpenRatio + 0.035) &&
    mouthPuckerRise < 0.16
  ) {
    return {
      key: "RaisedBrows",
      score: Math.min(
        1,
        raisedBrowScore + browGeometryScore * 0.24
      ),
    };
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

function resolveDetection(
  customPose,
  handDetection,
  faceDetection,
  handResult
) {
  if (customPose) return customPose;

  if (handDetection && faceDetection) {
    const comboKey =
      COMBO_REACTION_MAP[`${handDetection.key}+${faceDetection.key}`];

    if (comboKey) {
      return {
        key: comboKey,
        score: Math.min(
          handDetection.score ?? 1,
          faceDetection.score ?? 1
        ),
      };
    }
  }

  if (handDetection) return handDetection;

  const handsVisible = (handResult?.landmarks?.length ?? 0) > 0;

  // While the user is moving a hand into position, do not let a weak face
  // guess steal the result. This is what previously caused Kiss to appear
  // while trying Rock On or another hand pose.
  if (handsVisible && faceDetection) {
    return faceDetection.score >= 0.9 ? faceDetection : null;
  }

  return faceDetection ?? null;
}

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const FACE_FEATURE_GROUPS = [
  [10, 109, 67, 103, 54, 21, 162, 127, 234, 93, 132, 58, 172, 136, 150, 149, 176, 148, 152, 377, 400, 378, 379, 365, 397, 288, 361, 323, 454, 356, 389, 251, 284, 332, 297, 338],
  [33, 160, 158, 133, 153, 144, 33],
  [362, 385, 387, 263, 373, 380, 362],
  [61, 146, 91, 181, 84, 17, 314, 405, 321, 375, 291, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95, 78, 61],
];

const FACE_EYEBROW_GROUPS = [
  [70, 63, 105, 66, 107],
  [46, 53, 52, 65, 55],
  [336, 296, 334, 293, 300],
  [285, 295, 282, 283, 276],
];

function drawTrackingOverlay(canvas, video, handResult, faceResult) {
  if (!canvas || !video?.videoWidth || !video?.videoHeight) return;

  const width = Math.max(1, Math.round(canvas.clientWidth));
  const height = Math.max(1, Math.round(canvas.clientHeight));
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const renderWidth = Math.round(width * pixelRatio);
  const renderHeight = Math.round(height * pixelRatio);

  if (canvas.width !== renderWidth || canvas.height !== renderHeight) {
    canvas.width = renderWidth;
    canvas.height = renderHeight;
  }

  const context = canvas.getContext("2d");
  if (!context) return;

  context.clearRect(0, 0, renderWidth, renderHeight);
  context.save();
  context.scale(pixelRatio, pixelRatio);

  const coverScale = Math.max(
    width / video.videoWidth,
    height / video.videoHeight
  );
  const renderedVideoWidth = video.videoWidth * coverScale;
  const renderedVideoHeight = video.videoHeight * coverScale;
  const offsetX = (width - renderedVideoWidth) / 2;
  const offsetY = (height - renderedVideoHeight) / 2;

  const pointToCanvas = (point) => ({
    x: offsetX + point.x * renderedVideoWidth,
    y: offsetY + point.y * renderedVideoHeight,
  });

  const hands = handResult?.landmarks ?? [];
  context.lineWidth = 1.45;
  context.strokeStyle = "rgba(132, 255, 198, 0.68)";
  context.fillStyle = "rgba(207, 255, 230, 0.94)";

  hands.forEach((hand) => {
    HAND_CONNECTIONS.forEach(([fromIndex, toIndex]) => {
      const from = hand[fromIndex];
      const to = hand[toIndex];
      if (!from || !to) return;

      const first = pointToCanvas(from);
      const second = pointToCanvas(to);
      context.beginPath();
      context.moveTo(first.x, first.y);
      context.lineTo(second.x, second.y);
      context.stroke();
    });

    hand.forEach((point, index) => {
      const converted = pointToCanvas(point);
      context.beginPath();
      context.arc(converted.x, converted.y, index % 4 === 0 ? 3.1 : 2.2, 0, Math.PI * 2);
      context.fill();
    });
  });

  const face = faceResult?.faceLandmarks?.[0];
  if (face) {
    context.lineWidth = 1.1;
    context.strokeStyle = "rgba(183, 151, 255, 0.5)";
    context.fillStyle = "rgba(225, 211, 255, 0.62)";

    FACE_FEATURE_GROUPS.forEach((group) => {
      context.beginPath();
      group.forEach((index, groupIndex) => {
        const point = face[index];
        if (!point) return;
        const converted = pointToCanvas(point);
        if (groupIndex === 0) {
          context.moveTo(converted.x, converted.y);
        } else {
          context.lineTo(converted.x, converted.y);
        }
      });
      context.stroke();
    });

    // Eyebrows are drawn separately and more brightly so their movement is
    // visible while testing the raised-brow and pout reactions.
    context.lineWidth = 1.8;
    context.strokeStyle = "rgba(151, 255, 206, 0.82)";
    context.fillStyle = "rgba(211, 255, 233, 0.94)";

    FACE_EYEBROW_GROUPS.forEach((group) => {
      context.beginPath();

      group.forEach((index, groupIndex) => {
        const point = face[index];
        if (!point) return;

        const converted = pointToCanvas(point);

        if (groupIndex === 0) {
          context.moveTo(converted.x, converted.y);
        } else {
          context.lineTo(converted.x, converted.y);
        }

        context.save();
        context.beginPath();
        context.arc(
          converted.x,
          converted.y,
          1.85,
          0,
          Math.PI * 2
        );
        context.fill();
        context.restore();
      });

      context.stroke();
    });

    context.fillStyle = "rgba(225, 211, 255, 0.62)";

    face.forEach((point, index) => {
      if (index % 7 !== 0) return;
      const converted = pointToCanvas(point);
      context.beginPath();
      context.arc(converted.x, converted.y, 1.15, 0, Math.PI * 2);
      context.fill();
    });
  }

  context.restore();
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
      minHandDetectionConfidence: 0.48,
      minHandPresenceConfidence: 0.48,
      minTrackingConfidence: 0.48,
      cannedGesturesClassifierOptions: {
        scoreThreshold: 0.52,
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
      minFaceDetectionConfidence: 0.5,
      minFacePresenceConfidence: 0.5,
      minTrackingConfidence: 0.48,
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
  const location = useLocation();
  const { isComplete: birthdayJourneyComplete } = useBirthdayJourney();

  const previewAccess = ["vanilla-16", "1"].includes(
    new URLSearchParams(location.search).get("preview")
  );
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const animationFrameRef = useRef(null);
  const gestureRecognizerRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const runningRef = useRef(false);
  const lastHandInferenceRef = useRef(0);
  const lastFaceInferenceRef = useRef(0);
  const lastVideoTimeRef = useRef(-1);
  const lastStatusRef = useRef("Camera is waiting politely.");
  const candidateRef = useRef({
    key: null,
    startedAt: 0,
    lastSeenAt: 0,
    bestScore: 0,
  });
  const lastCommittedRef = useRef({ key: null, at: 0 });
  const latestHandRef = useRef(null);
  const latestFaceRef = useRef(null);
  const latestHandResultRef = useRef(null);
  const latestFaceResultRef = useRef(null);
  const activeMemeVideoRef = useRef(null);
  const bonusVideoRef = useRef(null);
  const trackingCanvasRef = useRef(null);
  const faceScoreSmoothingRef = useRef({});
  const faceBaselineRef = useRef(createFaceBaselineState());
  const detectionPausedRef = useRef(false);
  const mediaPreloadRef = useRef([]);

  const [phase, setPhase] = useState("intro");
  const [status, setStatus] = useState("Camera is waiting politely.");
  const [errorMessage, setErrorMessage] = useState("");
  const [activeReactionKey, setActiveReactionKey] = useState(null);
  const [candidateKey, setCandidateKey] = useState(null);
  const [unlockedKeys, setUnlockedKeys] = useState([]);
  const [memeSoundEnabled, setMemeSoundEnabled] = useState(false);
  const [memePlaybackBlocked, setMemePlaybackBlocked] = useState(false);
  const [selectedBonusClip, setSelectedBonusClip] = useState(null);
  const [bonusNeedsTap, setBonusNeedsTap] = useState(false);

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
  const bonusUnlocked = unlockedKeys.length >= BONUS_UNLOCK_COUNT;
  const reactionsUntilBonus = Math.max(
    0,
    BONUS_UNLOCK_COUNT - unlockedKeys.length
  );

  const updateStatus = useCallback((nextStatus) => {
    if (lastStatusRef.current === nextStatus) return;

    lastStatusRef.current = nextStatus;
    setStatus(nextStatus);
  }, []);

  const playMemeWithSound = useCallback(async () => {
    const video = activeMemeVideoRef.current;
    if (!video) return;

    setMemeSoundEnabled(true);
    video.muted = false;
    video.volume = 1;

    try {
      await video.play();
      setMemePlaybackBlocked(false);
    } catch {
      setMemePlaybackBlocked(true);
    }
  }, []);

  const toggleMemeSound = useCallback(async () => {
    const nextSoundState = !memeSoundEnabled;
    setMemeSoundEnabled(nextSoundState);

    const video = activeMemeVideoRef.current;
    if (!video) return;

    video.muted = !nextSoundState;
    video.volume = 1;

    if (!nextSoundState) {
      setMemePlaybackBlocked(false);
      return;
    }

    try {
      await video.play();
      setMemePlaybackBlocked(false);
    } catch {
      setMemePlaybackBlocked(true);
    }
  }, [memeSoundEnabled]);

  const playBonusWithSound = useCallback(async () => {
    const video = bonusVideoRef.current;
    if (!video) return;

    video.muted = false;
    video.volume = 1;

    try {
      await video.play();
      setBonusNeedsTap(false);
    } catch {
      setBonusNeedsTap(true);
    }
  }, []);

  useEffect(() => {
    const video = activeMemeVideoRef.current;
    if (!video) return;

    video.volume = 1;
    video.muted = !memeSoundEnabled;

    if (memeSoundEnabled) {
      video.play().then(
        () => setMemePlaybackBlocked(false),
        () => setMemePlaybackBlocked(true)
      );
    }
  }, [activeReactionKey, memeSoundEnabled]);

  const commitReaction = useCallback((key) => {
    const now = performance.now();
    const previous = lastCommittedRef.current;

    if (previous.key === key && now - previous.at < REACTION_COOLDOWN_MS) {
      return;
    }

    if (
      previous.key &&
      previous.key !== key &&
      now - previous.at < REACTION_SWITCH_LOCK_MS
    ) {
      return;
    }

    lastCommittedRef.current = { key, at: now };
    setMemePlaybackBlocked(false);
    setActiveReactionKey(key);
    setUnlockedKeys((current) =>
      current.includes(key) ? current : [...current, key]
    );
  }, []);

  const considerReaction = useCallback(
    (detection, now) => {
      const key = detection?.key ?? null;
      const score = Math.max(0, Math.min(1, detection?.score ?? 0.6));
      const currentCandidate = candidateRef.current;

      // Keep a good candidate alive through a tiny tracking dropout. This is
      // the main thing that prevents the hold timer from constantly restarting.
      if (!key || !memeMirrorReactionMap[key]) {
        if (
          currentCandidate.key &&
          now - currentCandidate.lastSeenAt <= CANDIDATE_GRACE_MS
        ) {
          return;
        }

        candidateRef.current = {
          key: null,
          startedAt: 0,
          lastSeenAt: 0,
          bestScore: 0,
        };
        setCandidateKey(null);
        return;
      }

      if (currentCandidate.key !== key) {
        candidateRef.current = {
          key,
          startedAt: now,
          lastSeenAt: now,
          bestScore: score,
        };
        setCandidateKey(key);
        return;
      }

      currentCandidate.lastSeenAt = now;
      currentCandidate.bestScore = Math.max(currentCandidate.bestScore, score);

      const baseHoldMs =
        key === "Wink"
          ? WINK_HOLD_MS
          : key === "TongueOut"
            ? TONGUE_HOLD_MS
            : key === "Kiss"
              ? KISS_HOLD_MS
              : key === "Pout"
                ? POUT_HOLD_MS
                : CUSTOM_POSE_KEYS.has(key)
                  ? CUSTOM_POSE_HOLD_MS
                  : COMBO_REACTION_KEYS.has(key)
                    ? COMBO_HOLD_MS
                    : FACIAL_REACTION_KEYS.has(key)
                      ? FACE_HOLD_MS
                      : HAND_HOLD_MS;

      const confidenceMultiplier =
        currentCandidate.bestScore >= HIGH_CONFIDENCE_SCORE
          ? 0.62
          : currentCandidate.bestScore >= MEDIUM_CONFIDENCE_SCORE
            ? 0.8
            : 1;

      const effectiveHoldMs = Math.max(
        95,
        Math.round(baseHoldMs * confidenceMultiplier)
      );

      if (now - currentCandidate.startedAt >= effectiveHoldMs) {
        commitReaction(key);
        candidateRef.current = {
          key: null,
          startedAt: 0,
          lastSeenAt: 0,
          bestScore: 0,
        };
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

    candidateRef.current = {
      key: null,
      startedAt: 0,
      lastSeenAt: 0,
      bestScore: 0,
    };
    setCandidateKey(null);
    faceScoreSmoothingRef.current = {};
    faceBaselineRef.current = createFaceBaselineState();
    detectionPausedRef.current = false;

    const canvas = trackingCanvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);

    setPhase("intro");
    updateStatus("Camera stopped. Nothing was recorded.");
  }, [updateStatus]);

  const runDetectionLoop = useCallback(() => {
    if (!runningRef.current) return;

    const video = videoRef.current;
    const now = performance.now();

    if (detectionPausedRef.current) {
      animationFrameRef.current = requestAnimationFrame(runDetectionLoop);
      return;
    }

    // Only run inference when the camera has produced a genuinely new frame.
    // This avoids wasting CPU/GPU time on the same frame and makes results feel
    // noticeably snappier on normal laptops.
    const hasNewVideoFrame =
      video &&
      video.readyState >= 2 &&
      video.currentTime !== lastVideoTimeRef.current;

    if (hasNewVideoFrame) {
      lastVideoTimeRef.current = video.currentTime;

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

          const rawFaceScores = blendshapeMap(faceResult);
          const smoothedFaceScores = smoothBlendshapeScores(
            rawFaceScores,
            faceScoreSmoothingRef.current
          );
          faceScoreSmoothingRef.current = smoothedFaceScores;

          const baselineState = faceBaselineRef.current;
          if (!baselineState.ready && Object.keys(rawFaceScores).length) {
            addFaceBaselineSample(
              baselineState,
              smoothedFaceScores,
              faceGeometryMetrics(faceResult),
              now
            );
          }

          const facialReaction = baselineState.ready
            ? inferFacialReaction(
                faceResult,
                smoothedFaceScores,
                baselineState.values
              )
            : null;

          latestFaceRef.current = facialReaction
            ? { ...facialReaction, at: now }
            : null;

          lastFaceInferenceRef.current = now;
        }

        const freshHand =
          latestHandRef.current && now - latestHandRef.current.at < 240
            ? latestHandRef.current
            : null;

        const freshFace =
          latestFaceRef.current && now - latestFaceRef.current.at < 300
            ? latestFaceRef.current
            : null;

        const freshHandResult =
          latestHandResultRef.current &&
          now - latestHandResultRef.current.at < 280
            ? latestHandResultRef.current.result
            : null;

        const freshFaceResult =
          latestFaceResultRef.current &&
          now - latestFaceResultRef.current.at < 340
            ? latestFaceResultRef.current.result
            : null;

        drawTrackingOverlay(
          trackingCanvasRef.current,
          video,
          freshHandResult,
          freshFaceResult
        );

        const baselineState = faceBaselineRef.current;

        if (!baselineState.ready) {
          considerReaction(null, now);
          const progress = Math.min(
            100,
            Math.round(
              (baselineState.count / CALIBRATION_SAMPLE_TARGET) * 100
            )
          );
          updateStatus(
            `Calibrating to your neutral face… ${progress}% · look straight for a moment.`
          );
        } else {
          const customPose = inferCustomPose(
            freshHandResult,
            freshFaceResult
          );
          const detection = resolveDetection(
            customPose,
            freshHand,
            freshFace,
            freshHandResult
          );

          considerReaction(detection, now);

          if (detection) {
            const reaction = memeMirrorReactionMap[detection.key];
            updateStatus(`${reaction?.label ?? detection.key} detected`);
          } else {
            updateStatus("Try one of the twenty reactions below.");
          }
        }
      } catch (error) {
        console.error("Meme Mirror detection error", error);
        updateStatus("The detector blinked. Keep posing—it will retry.");
      }
    }

    animationFrameRef.current = requestAnimationFrame(runDetectionLoop);
  }, [considerReaction, updateStatus]);

  const startCamera = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMessage(
        "This browser cannot open the camera. Try a current Chrome, Edge, or Safari browser."
      );
      setPhase("error");
      return;
    }

    setErrorMessage("");
    setPhase("loading");
    updateStatus("Asking the browser for camera permission…");

    let startStage = "camera";

    try {
      // Open the camera first. This lets us distinguish a busy/blocked camera
      // from a model-loading failure instead of showing one generic message.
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

      startStage = "models";
      updateStatus("Loading the tiny reaction detective…");

      if (!gestureRecognizerRef.current || !faceLandmarkerRef.current) {
        const { gestureRecognizer, faceLandmarker } = await createVisionTasks();
        gestureRecognizerRef.current = gestureRecognizer;
        faceLandmarkerRef.current = faceLandmarker;
      }

      runningRef.current = true;
      setMemeSoundEnabled(false);
      setMemePlaybackBlocked(false);
      lastHandInferenceRef.current = 0;
      lastFaceInferenceRef.current = 0;
      lastVideoTimeRef.current = -1;
      latestHandRef.current = null;
      latestFaceRef.current = null;
      latestHandResultRef.current = null;
      latestFaceResultRef.current = null;
      faceScoreSmoothingRef.current = {};
      faceBaselineRef.current = createFaceBaselineState();
      faceBaselineRef.current.startedAt = performance.now();
      candidateRef.current = {
        key: null,
        startedAt: 0,
        lastSeenAt: 0,
        bestScore: 0,
      };
      setCandidateKey(null);
      setPhase("live");
      updateStatus(
        "Calibrating to your neutral face… look straight for a moment."
      );
      animationFrameRef.current = requestAnimationFrame(runDetectionLoop);
    } catch (error) {
      console.error("Could not start Meme Mirror", error);
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;

      const errorName = error?.name ?? "";
      const permissionDenied =
        errorName === "NotAllowedError" ||
        errorName === "PermissionDeniedError";
      const cameraBusy =
        errorName === "NotReadableError" ||
        errorName === "TrackStartError" ||
        errorName === "AbortError";
      const cameraMissing =
        errorName === "NotFoundError" ||
        errorName === "DevicesNotFoundError";
      const unsupportedConstraint = errorName === "OverconstrainedError";

      let nextMessage =
        "The camera could not start. Close other camera apps and try again.";

      if (permissionDenied) {
        nextMessage =
          "Camera permission was blocked. Allow camera access for localhost, then press Try again.";
      } else if (cameraBusy) {
        nextMessage =
          "Your camera is already being used by another tab or app. Stop the camera in the VS Code preview, Camera, Teams, Discord, or another browser, then press Try again.";
      } else if (cameraMissing) {
        nextMessage =
          "No available camera was found. Connect or enable a camera, then press Try again.";
      } else if (unsupportedConstraint) {
        nextMessage =
          "The camera rejected the requested resolution. Reload the page and try again.";
      } else if (startStage === "models") {
        nextMessage =
          "The camera opened, but the reaction models could not load. Check the connection or temporarily disable a content-blocking extension for localhost, then try again.";
      }

      setErrorMessage(nextMessage);
      setPhase("error");
      updateStatus("The reaction detective is temporarily confused.");
    }
  }, [runDetectionLoop, updateStatus]);

  useEffect(() => {
    if (!selectedBonusClip) {
      detectionPausedRef.current = false;
      return undefined;
    }

    detectionPausedRef.current = true;
    setBonusNeedsTap(true);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedBonusClip(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      detectionPausedRef.current = false;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedBonusClip]);

  useEffect(() => {
    const sources = [
      ...memeMirrorReactions
        .filter(
          (reaction) =>
            reaction.mediaType === "video" ||
            /\.mp4(?:$|\?)/i.test(reaction.image ?? "")
        )
        .map((reaction) => reaction.image),
      ...BONUS_CLIPS.map((clip) => clip.src),
    ];

    mediaPreloadRef.current = sources.map((source) => {
      const media = document.createElement("video");
      media.preload = "auto";
      media.muted = true;
      media.playsInline = true;
      media.src = source;
      media.load();
      return media;
    });

    return () => {
      mediaPreloadRef.current.forEach((media) => {
        media.removeAttribute("src");
        media.load();
      });
      mediaPreloadRef.current = [];
    };
  }, []);

  useEffect(() => {
    return () => {
      runningRef.current = false;

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      detectionPausedRef.current = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      gestureRecognizerRef.current?.close?.();
      faceLandmarkerRef.current?.close?.();
    };
  }, []);

  if (!birthdayJourneyComplete && !previewAccess) {
    return <Navigate to="/birthday-preview" replace />;
  }

  return (
    <main className="meme-mirror-page">
        <div className="meme-mirror-shell">
          <header className="meme-mirror-header">
            <Link className="meme-mirror-back" to="/final-letter">
              ← final letter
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
              <span>
                Best used with your face and both hands clearly visible. Look
                straight for one second when calibration begins.
              </span>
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
                      <div className="meme-reaction-media-frame">
                        <video
                          ref={activeMemeVideoRef}
                          key={activeReaction.image}
                          src={activeReaction.image}
                          aria-label={`Meme for ${activeReaction.label}`}
                          autoPlay
                          loop
                          muted={!memeSoundEnabled}
                          controls
                          playsInline
                          preload="auto"
                          onCanPlay={(event) => {
                            event.currentTarget.volume = 1;
                            event.currentTarget.muted = !memeSoundEnabled;
                            event.currentTarget.play().then(
                              () => setMemePlaybackBlocked(false),
                              () => setMemePlaybackBlocked(true)
                            );
                          }}
                        />

                        {memePlaybackBlocked && (
                          <button
                            type="button"
                            className="meme-video-play-overlay"
                            onClick={playMemeWithSound}
                          >
                            ▶ Play this meme with sound
                          </button>
                        )}
                      </div>
                    ) : (
                      <img
                        src={activeReaction.image}
                        alt={`Meme for ${activeReaction.label}`}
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
                  <canvas
                    ref={trackingCanvasRef}
                    className="meme-tracking-canvas"
                    aria-hidden="true"
                  />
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

                  <div className="meme-camera-actions">
                    <button type="button" onClick={toggleMemeSound}>
                      {memeSoundEnabled
                        ? "🔊 Meme sound enabled"
                        : "🔇 Turn meme sound on"}
                    </button>

                    <button type="button" onClick={stopCamera}>
                      Stop camera
                    </button>
                  </div>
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

          <section
            className={`meme-bonus-section ${
              bonusUnlocked ? "is-unlocked" : "is-locked"
            }`}
          >
            <div className="meme-bonus-heading">
              <div>
                <p>classified birthday footage</p>
                <h2>Vanilla’s Secret Video Vault</h2>
              </div>

              <span className="meme-bonus-status">
                {bonusUnlocked
                  ? "🔓 Unlocked"
                  : `🔒 ${reactionsUntilBonus} more reaction${
                      reactionsUntilBonus === 1 ? "" : "s"
                    } to unlock`}
              </span>
            </div>

            <div className="meme-bonus-grid">
              {BONUS_CLIPS.map((clip) => (
                <button
                  key={clip.key}
                  type="button"
                  className="meme-bonus-card"
                  disabled={!bonusUnlocked}
                  onClick={() => setSelectedBonusClip(clip)}
                >
                  <span className="meme-bonus-emoji" aria-hidden="true">
                    {bonusUnlocked ? clip.emoji : "🔒"}
                  </span>

                  <div>
                    <strong>{clip.title}</strong>
                    <small>
                      {bonusUnlocked
                        ? clip.description
                        : "Discover 16 reactions to watch this clip."}
                    </small>
                  </div>

                  <i aria-hidden="true">{bonusUnlocked ? "▶" : "?"}</i>
                </button>
              ))}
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

          {selectedBonusClip && (
            <div
              className="meme-bonus-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="meme-bonus-modal-title"
              onClick={() => setSelectedBonusClip(null)}
            >
              <article
                className="meme-bonus-modal-card"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="meme-bonus-close"
                  aria-label="Close bonus video"
                  onClick={() => setSelectedBonusClip(null)}
                >
                  ×
                </button>

                <div className="meme-bonus-modal-copy">
                  <span>
                    {selectedBonusClip.emoji} classified birthday footage
                  </span>
                  <h2 id="meme-bonus-modal-title">
                    {selectedBonusClip.title}
                  </h2>
                </div>

                <div className="meme-bonus-video-frame">
                  <video
                    ref={bonusVideoRef}
                    key={selectedBonusClip.src}
                    src={selectedBonusClip.src}
                    controls
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(event) => {
                      event.currentTarget.pause();
                      event.currentTarget.currentTime = 0;
                      event.currentTarget.muted = false;
                      event.currentTarget.volume = 1;
                    }}
                  />

                  {bonusNeedsTap && (
                    <button
                      type="button"
                      className="meme-video-play-overlay"
                      onClick={playBonusWithSound}
                    >
                      ▶ Play with sound
                    </button>
                  )}
                </div>

                <p>
                  This clip is optimized for browsers and opens with its
                  original audio. Tap the play-with-sound button if autoplay is
                  blocked.
                </p>
              </article>
            </div>
          )}
        </div>
    </main>
  );
}
