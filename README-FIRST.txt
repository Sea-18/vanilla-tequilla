VANILLA TEQUILA — CURRENT PROJECT GUIDE

Run locally
1. Open the inner vanilla-tequilla folder in VS Code.
2. Run: npm install
3. Run: npm run dev
4. Open: http://localhost:5173

Private birthday preview
- Full entry flow:
  http://localhost:5173/?preview=vanilla-16
- Birthday Preview directly:
  http://localhost:5173/birthday-preview?preview=vanilla-16
- Meme Mirror directly:
  http://localhost:5173/meme-mirror?preview=vanilla-16

Before every Git checkpoint
1. Run: npm run check
2. Run: git status
3. Run: git add .
4. Run: git commit -m "your checkpoint message"
5. Run: git push origin main

Production
- Build command: npm run build
- Output folder: dist
- Vercel uses vercel.json for SPA routing and camera permissions.
- Camera access works on localhost and HTTPS deployments.

Do not include these in future backup ZIP files
- node_modules
- dist
- .git

The main personalisation files are:
- src/data/birthdayPersonalization.js
- src/data/movieSceneEasterEggs.js
- src/pages/BirthdayPhotocards.jsx
- src/data/memeMirrorReactions.js
