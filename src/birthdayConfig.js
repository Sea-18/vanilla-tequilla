export const BIRTHDAY_UNLOCK_AT = "2026-08-16T00:00:00+05:30";
export const BIRTHDAY_UNLOCK_ISO = BIRTHDAY_UNLOCK_AT;

export const BIRTHDAY_PREVIEW_CODE = "vanilla-16";
export const BIRTHDAY_PREVIEW_VALUE = BIRTHDAY_PREVIEW_CODE;
export const BIRTHDAY_PREVIEW_TOKEN = BIRTHDAY_PREVIEW_CODE;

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
    status: "Coming next",
  },
  {
    icon: "📸",
    title: "Photocard Memory Album",
    text: "Interactive album cards, flip effects, locked memories, emerald borders, and white rose details.",
    status: "Coming next",
  },
  {
    icon: "💚",
    title: "Choose Your Mood",
    text: "Pick a mood and the site changes music, visuals, colors, and comfort messages.",
    status: "Coming next",
  },
  {
    icon: "💌",
    title: "Sealed Birthday Letter",
    text: "A magical emerald wax-seal letter reveal that opens first on her birthday.",
    status: "Locked until birthday",
  },
];

export function getBirthdayAccess() {
  const unlockTime = new Date(BIRTHDAY_UNLOCK_AT).getTime();
  const nowTime = Date.now();

  let previewMode = false;

  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);

    previewMode =
      params.get("preview") === BIRTHDAY_PREVIEW_CODE ||
      params.get("preview") === BIRTHDAY_PREVIEW_VALUE ||
      params.get("token") === BIRTHDAY_PREVIEW_TOKEN;
  }

  return {
    unlockedByDate: nowTime >= unlockTime,
    previewMode,
    canSeeBirthdayUpdate: nowTime >= unlockTime || previewMode,
    unlockDate: new Date(BIRTHDAY_UNLOCK_AT),
  };
}

export default {
  BIRTHDAY_UNLOCK_AT,
  BIRTHDAY_UNLOCK_ISO,
  BIRTHDAY_PREVIEW_CODE,
  BIRTHDAY_PREVIEW_VALUE,
  BIRTHDAY_PREVIEW_TOKEN,
  friendProfile,
  birthdayFeatures,
  getBirthdayAccess,
};