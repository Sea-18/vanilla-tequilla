/*
  VANILLA TEQUILA — PERSONALISATION HUB

  Later, this is the main file you will edit when adding:
  - your real opening letter
  - your real final letter
  - both Beautiful Things clips
  - poster images
  - personal titles and captions

  Keep each paragraph inside quotation marks and separated by commas.
*/

export const openingLetterParagraphs = [
  "Hey Vanilla Tequila…",
  "[OPENING LETTER — paragraph 1 goes here.]",
  "[OPENING LETTER — paragraph 2 goes here.]",
  "[OPENING LETTER — paragraph 3 goes here.]",
  "[Add as many opening-letter paragraphs as you need.]",
];

export const openingLetterSignature = {
  softLine: "made with a lot of care,",
  name: "just a hehehehehe guy",
};

export const finalLetterContent = {
  label: "the last page",
  title: "A letter from me to you",

  paragraphs: [
    "Hey Vanilla Tequila…",
    "[FINAL LETTER — your main personal emotional writing begins here.]",
    "[FINAL LETTER — add the next paragraph here.]",
    "[FINAL LETTER — continue your writing here.]",
    "[FINAL LETTER — this entire placeholder will later be replaced by your own words.]",
  ],

  signature: {
    softLine: "with care,",
    name: "just a hehehehehe guy",
  },

  transitionText: "Alright, enough crying. Now let’s smile.",
};

export const beautifulThingsExperience = {
  trigger: "beautiful things",

  eyebrow: "A HIDDEN SCENE WAS FOUND",
  title: "Beautiful Things",
  intro:
    "Two little scenes are waiting here. Pick whichever one feels right first.",

  scenes: [
    {
      id: "beautiful-things-one",
      number: "01",
      emoji: "🎞️",
      title: "[CLIP ONE TITLE]",
      caption: "[Add the personal caption for the first clip here.]",

      /*
        Later, add your first MP4 to:
        public/story-assets/beautiful-things/scene-one.mp4

        Then change src below to:
        "/story-assets/beautiful-things/scene-one.mp4"
      */
      src: "",

      /*
        Optional poster image:
        public/story-assets/beautiful-things/scene-one-poster.jpg

        Then change poster below to:
        "/story-assets/beautiful-things/scene-one-poster.jpg"
      */
      poster: "",
    },
    {
      id: "beautiful-things-two",
      number: "02",
      emoji: "🌙",
      title: "[CLIP TWO TITLE]",
      caption: "[Add the personal caption for the second clip here.]",

      /*
        Later, add your second MP4 to:
        public/story-assets/beautiful-things/scene-two.mp4

        Then change src below to:
        "/story-assets/beautiful-things/scene-two.mp4"
      */
      src: "",

      /*
        Optional poster image:
        public/story-assets/beautiful-things/scene-two-poster.jpg

        Then change poster below to:
        "/story-assets/beautiful-things/scene-two-poster.jpg"
      */
      poster: "",
    },
  ],
};
