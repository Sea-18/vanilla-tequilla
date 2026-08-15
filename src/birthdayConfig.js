export const friendProfile = {
  name: "Vanilla Tequila",
  birthday: "16 Aug 2026",
  favoriteColor: "Emerald green",
  favoriteSongs: ["No Way Back", "Moonstruck"],
  favoriteArtist: "Britney Spears",
  favoriteFlower: "White roses",
  favoriteAnimals: ["Jaguars", "Tigers"],
  likes: ["Bikes", "Harry Potter", "K-pop", "Soft night vibes"],
  insideJokes: [
    "Tata Consultancy Cervices",
    "Take care of your knees because without them you will be kneething",
    "Never eats dinner",
  ],
};

export const birthdayFeatures = [
  {
    icon: "🎧",
    title: "K-pop Music Player",
    text: "A polished player for No Way Back, Moonstruck, Britney vibes, floating lyrics, and concert lights.",
    status: "Ready",
  },
  {
    icon: "📸",
    title: "Photocard Memory Album",
    text: "Interactive album cards, flip effects, memories, emerald borders, and white rose details.",
    status: "Ready",
  },
  {
    icon: "💚",
    title: "Choose Your Mood",
    text: "Pick a mood and the site changes music, visuals, colors, and comfort messages.",
    status: "Ready",
  },
  {
    icon: "💌",
    title: "Sealed Birthday Letter",
    text: "A personal final letter waiting after the main birthday journey is explored.",
    status: "Journey ending",
  },
];

// The preserved project is intentionally unlocked.
// The original 2026 date lock and preview flow live in the archived OG build.
export function getBirthdayAccess() {
  return {
    unlockedByDate: true,
    previewMode: false,
    canSeeBirthdayUpdate: true,
    canEnterBirthdayWorld: true,
    unlockDate: null,
  };
}

export default {
  friendProfile,
  birthdayFeatures,
  getBirthdayAccess,
};
