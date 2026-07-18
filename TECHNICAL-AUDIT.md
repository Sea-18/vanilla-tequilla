# Vanilla Tequila technical audit

## Verification completed

- Installed dependencies from the current package lock.
- Ran a full production build successfully.
- Ran source linting after the fixes: **0 warnings, 0 errors**.
- Verified **66 active music, image, cover and video paths**: all referenced files exist.
- Inspected all seven Meme Mirror MP4 files: all use H.264 video and AAC 48 kHz stereo audio.
- Confirmed Vercel SPA routing configuration and added deployment-safe camera permissions.

## Fixed

### Birthday access and journey state

- Locked birthday routes can no longer be counted as explored before access is granted.
- Final Letter and Meme Mirror now recognise the same preview session as the main access gate.
- Preview activation no longer writes to session storage directly during component rendering.
- Unknown routes now return to Home instead of displaying an empty page.

### Providers and app lifecycle

- Removed the accidental second WeatherProvider.
- Added safe cleanup for the persistent global audio element.
- Added a direct `resumeSong()` operation so video modals do not depend on stale play/pause state.

### Modal and media coordination

- Added one reference-counted body-scroll lock shared by the whisper field, Beautiful Things,
  movie scenes, Memory Album and Meme Mirror bonus videos.
- Nested modal transitions can no longer accidentally re-enable page scrolling.
- Global music status now correctly displays loading, playing, paused, blocked and missing states.

### Performance

- Route-level code splitting was added.
- Meme Mirror and MediaPipe JavaScript no longer load with the Home page.
- Original main JavaScript: about 455 kB / 138 kB gzip.
- Audited main JavaScript: about 221 kB / 70 kB gzip.
- Original main CSS: about 235 kB / 45 kB gzip.
- Audited main CSS: about 147 kB / 29 kB gzip, with large page styles loaded only when needed.

### Production readiness

- Vercel fallback now explicitly targets `/index.html`.
- Added `Permissions-Policy: camera=(self), microphone=()` for Meme Mirror.
- Added safe referrer and MIME-sniffing headers.
- Added long-term caching only for Vite's hashed `/assets/` files.
- Added useful page title, description and theme colour.
- Added `npm run check` to run lint and build together.
- Replaced the stale old Meme Mirror patch README with current project instructions.

## Expected unfinished content — not technical errors

These remain intentionally empty until personalisation:

- Beautiful Things scene video and poster paths.
- Real favourite-movie scene files and entries.
- Opening letter placeholder paragraphs.
- Final birthday letter placeholder paragraphs.
- Any remaining Memory Album placeholder media.

## External runtime dependency

Meme Mirror's gesture and face `.task` models are currently downloaded from Google's MediaPipe
storage the first time the camera starts. The WASM runtime itself is already local. A working
internet connection is therefore still required for first-time model loading unless those two
model files are later copied into `public/meme-mirror/mediapipe/models/` and the two constants in
`MemeMirror.jsx` are changed to local paths.

## Backup hygiene

The ZIP supplied for this audit contained `node_modules`, `.git` and `dist`, even though they are
not needed in a project backup. Future ZIPs should exclude those folders; this makes the archive
much smaller and prevents Windows-specific dependencies from being copied between laptops.
