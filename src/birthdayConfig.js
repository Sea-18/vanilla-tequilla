export const BIRTHDAY_UNLOCK_AT = "2026-08-16T00:00:00+05:30";
export const BIRTHDAY_UNLOCK_ISO = BIRTHDAY_UNLOCK_AT;

export const BIRTHDAY_PREVIEW_CODE = "vanilla-16";
export const BIRTHDAY_PREVIEW_VALUE = BIRTHDAY_PREVIEW_CODE;
export const BIRTHDAY_PREVIEW_TOKEN = BIRTHDAY_PREVIEW_CODE;
export const BIRTHDAY_PREVIEW_SESSION_KEY =
  "vanillaBirthdayPreviewSession";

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

function previewQueryIsValid() {
  if (typeof window === "undefined") return false;

  const params = new URLSearchParams(window.location.search);

  const previewValue = params.get("preview");

  return (
    previewValue === BIRTHDAY_PREVIEW_CODE ||
    previewValue === BIRTHDAY_PREVIEW_VALUE ||
    previewValue === "1" ||
    params.get("token") === BIRTHDAY_PREVIEW_TOKEN
  );
}

export function enableBirthdayPreviewSession() {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(
      BIRTHDAY_PREVIEW_SESSION_KEY,
      "true"
    );
  } catch {
    // Preview still works on the current URL if session storage is blocked.
  }
}

export function disableBirthdayPreviewSession() {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.removeItem(BIRTHDAY_PREVIEW_SESSION_KEY);
  } catch {
    // Nothing else is required.
  }
}

function hasBirthdayPreviewSession() {
  if (typeof window === "undefined") return false;

  try {
    return (
      window.sessionStorage.getItem(BIRTHDAY_PREVIEW_SESSION_KEY) ===
      "true"
    );
  } catch {
    return false;
  }
}

export function getBirthdayAccess() {
  const unlockTime = new Date(BIRTHDAY_UNLOCK_AT).getTime();
  const nowTime = Date.now();
  const unlockedByDate = nowTime >= unlockTime;
  const validPreviewQuery = previewQueryIsValid();

  if (validPreviewQuery) {
    enableBirthdayPreviewSession();
  }

  const previewMode = validPreviewQuery || hasBirthdayPreviewSession();

  return {
    unlockedByDate,
    previewMode,
    canSeeBirthdayUpdate: unlockedByDate || previewMode,
    canEnterBirthdayWorld: unlockedByDate || previewMode,
    unlockDate: new Date(BIRTHDAY_UNLOCK_AT),
  };
}

export default {
  BIRTHDAY_UNLOCK_AT,
  BIRTHDAY_UNLOCK_ISO,
  BIRTHDAY_PREVIEW_CODE,
  BIRTHDAY_PREVIEW_VALUE,
  BIRTHDAY_PREVIEW_TOKEN,
  BIRTHDAY_PREVIEW_SESSION_KEY,
  friendProfile,
  birthdayFeatures,
  enableBirthdayPreviewSession,
  disableBirthdayPreviewSession,
  getBirthdayAccess,
};
