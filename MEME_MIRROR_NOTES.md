# Vanilla Meme Mirror — implementation notes

## Test URL

Run the project with `npm run dev`, then open:

`http://localhost:5173/meme-mirror?preview=vanilla-16`

The page is intentionally not linked from the homepage or Surprise Room yet. It is being kept hidden until the final birthday flow, letter, and two video clips are completed.

## Ten reactions

Seven hand reactions use MediaPipe Gesture Recognizer:

- Victory
- Thumb Up
- Thumb Down
- Open Palm
- Closed Fist
- Pointing Up
- I Love You

Three facial reactions use Face Landmarker blendshapes:

- Smile
- Shocked
- Wink

## Change the messages

Edit:

`src/data/memeMirrorReactions.js`

Each reaction has a `title` and `message`. The current message is temporary and is ready for personalisation.

## Replace the temporary meme artwork

Temporary local SVG cards live in:

`public/meme-mirror/`

You may replace any SVG with a JPG, PNG, GIF, WebP, or another SVG. Update the corresponding `image` path in `src/data/memeMirrorReactions.js` when the filename changes.

## Important camera behaviour

- The browser asks for camera permission only after the Start button is pressed.
- Camera frames are processed live in the browser.
- This feature does not record, upload, or save camera images.
- Camera access works on localhost and on an HTTPS deployment such as Vercel.
