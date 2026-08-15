# Vanilla Tequila preservation audit

## Baseline

The original project audit completed before this preservation pass reported:

- production build successful
- Oxlint: 0 warnings, 0 errors
- 66 active music/image/cover/video paths verified
- Meme Mirror MP4 media inspected
- Vercel SPA routing and camera permissions configured
- route-level code splitting enabled
- Meme Mirror/MediaPipe kept out of the initial Home bundle

The exact original project is archived separately as `vanilla-tequilla-OG-2026-birthday-build.zip`.

## Preservation changes

- Removed the temporary birthday teaser from the classic Home page.
- Removed the hidden Home → Final Letter birthday link.
- Removed the 2026 countdown/preview gate from the preserved project.
- Kept the birthday routes and reusable birthday architecture intact.
- Kept Meme Mirror unchanged in behavior.
- Kept Real Photocards and its modal architecture intact.
- Removed obsolete patch files and dead source modules identified by a static import-graph audit.
- Removed clearly unreferenced legacy assets while keeping all used music, story, photocard, and Meme Mirror media.
- Kept `package-lock.json` so dependencies can be recreated later with `npm ci`.

## External runtime dependency

Meme Mirror's gesture and face `.task` models are still downloaded from Google's MediaPipe storage on first camera use. The WASM runtime is local. A working internet connection is therefore still required for first-time model loading unless the two model files are later copied into `public/meme-mirror/mediapipe/models/` and the two constants in `MemeMirror.jsx` are changed to local paths.

## Final verification to run on the working machine

Because the supplied ZIP's `node_modules` bundle is incomplete in this environment, the final executable check must be run after a clean dependency install:

```bash
npm ci
npm run check
npm run dev
```

Do not deploy the preserved version until `npm run check` succeeds locally.
