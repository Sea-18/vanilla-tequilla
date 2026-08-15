VANILLA TEQUILA — PRESERVED PROJECT GUIDE

Purpose
- This is the finished reusable project.
- The 2026 birthday countdown and homepage teaser are intentionally gone.
- The birthday world remains intact for future personalisation.
- Meme Mirror and Real Photocards were not redesigned or rewritten.

Run locally
1. Open the project folder in VS Code.
2. Run: npm ci
3. Run: npm run check
4. Run: npm run dev
5. Open: http://localhost:5173

Future personalisation
- Letters/story: src/data/birthdayPersonalization.js
- Photocards: src/pages/BirthdayPhotocards.jsx
- Playlist: src/data/birthdayPlaylist.js
- Meme Mirror: src/data/memeMirrorReactions.js
- Mood page: src/pages/ChooseMood.jsx
- White Roses: src/pages/WhiteRoses.jsx
- Memory Wall: src/data/memories.js
- Secret messages: src/data/secretMessages.js
- Voicemails: src/data/voicemails.js
- Comfort cat: src/data/catComforts.js
- Profile details: src/birthdayConfig.js

Original build
- The original 2026 birthday build is archived separately.
- Do not use the archived build as the future working copy unless you specifically want the exact 2026 state.

Deployment
- npm run build
- Deploy the generated dist folder with the existing Vercel configuration.
- Meme Mirror requires HTTPS/localhost camera permission.
