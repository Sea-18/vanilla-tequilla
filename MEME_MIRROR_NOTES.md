# Vanilla Meme Mirror — preservation notes

## Test URL

Run the project with `npm run dev`, then open:

`http://localhost:5173/meme-mirror`

Meme Mirror is intentionally not linked from the classic homepage. It remains part of the preserved birthday world and can be personalised later.

## Reactions

The current build contains 20 reactions covering hand gestures, facial expressions, and combined/custom poses. The exact reaction map lives in:

`src/data/memeMirrorReactions.js`

## Personalisation

Change titles, messages, prompts, and local media paths in:

`src/data/memeMirrorReactions.js`

The actual media files live under:

`public/meme-mirror/memes/`

The two bonus clips live under:

`public/meme-mirror/bonus-clips/`

## Important camera behaviour

- The browser asks for camera permission only after the Start button is pressed.
- Camera frames are processed locally in the browser.
- The feature does not record, upload, or save camera images.
- Camera access works on localhost and on an HTTPS deployment.

## MediaPipe models

The WASM runtime is stored locally in:

`public/meme-mirror/mediapipe/wasm/`

The gesture and face `.task` models are currently downloaded from Google's MediaPipe storage at runtime. If those URLs ever stop working, place local model files under `public/meme-mirror/mediapipe/models/` and update the two model constants in `src/pages/MemeMirror.jsx`.
