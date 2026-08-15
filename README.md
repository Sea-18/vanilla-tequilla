# Vanilla Tequila — Preserved Project

This is the finished, reusable Vanilla Tequila birthday/comfort website.

## What this version is

The temporary 2026 birthday countdown, preview token, and public homepage teaser have been removed.
The birthday world itself is preserved and remains available through its routes so it can be personalised for someone in the future.

The original 2026 birthday build is archived separately as:

- `vanilla-tequilla-OG-2026-birthday-build.zip`

## Run locally

```bash
npm ci
npm run check
npm run dev
```

Open `http://localhost:5173`.

## Production

```bash
npm run build
```

The Vercel configuration is intentionally kept because it provides SPA routing and the camera permissions required by Meme Mirror.

## Personalisation map

When Vanilla Tequila eventually gets a new recipient, start with:

- `src/data/birthdayPersonalization.js` — opening/final letters and story content.
- `src/pages/BirthdayPhotocards.jsx` — real photocard memories and captions.
- `src/data/birthdayPlaylist.js` — music.
- `src/data/memeMirrorReactions.js` — Meme Mirror reactions/media.
- `src/pages/ChooseMood.jsx` — mood-specific content.
- `src/pages/WhiteRoses.jsx` — rose garden notes/content.
- `src/data/memories.js` — Memory Wall content.
- `src/data/secretMessages.js` — secret messages.
- `src/data/voicemails.js` — voicemail-style messages.
- `src/data/catComforts.js` — comfort messages.
- `src/birthdayConfig.js` — profile-level details used by the birthday build.

## Important preservation rule

Do not delete `public/` media just to make the repository smaller. The used music, covers, story assets, Meme Mirror media, and MediaPipe WASM files are part of the working project.

Meme Mirror still downloads its two `.task` models from Google's MediaPipe storage at runtime. The WASM runtime is local. If Google ever stops serving those model URLs, copy the models into `public/meme-mirror/mediapipe/models/` and update the two model constants in `src/pages/MemeMirror.jsx`.

## Backup hygiene

Do not keep these in a backup ZIP:

- `node_modules/`
- `dist/`
- `.git/`

Keep `package-lock.json`. It pins the dependency tree needed to recreate `node_modules` later.
