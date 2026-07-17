export const BIRTHDAY_JOURNEY_STORAGE_KEY = "vanillaBirthdayJourney";
export const BIRTHDAY_JOURNEY_EVENT = "vanillaBirthdayJourneyUpdated";

export const birthdayJourneyStops = [
  {
    key: "music-lounge",
    icon: "🎧",
    label: "Music Lounge",
    description: "A private playlist corner for all her different moods.",
    path: "/birthday-music",
    paths: ["/birthday-music"],
  },
  {
    key: "memory-album",
    icon: "📸",
    label: "Memory Album",
    description: "A tiny album of pictures, moments, and questionable captions.",
    path: "/birthday-photocards",
    paths: ["/birthday-photocards"],
  },
  {
    key: "choose-mood",
    icon: "💚",
    label: "Choose Your Mood",
    description: "Music, weather, and messages that change with the day.",
    path: "/choose-mood",
    paths: ["/choose-mood"],
  },
  {
    key: "white-roses",
    icon: "🤍",
    label: "White Roses",
    description: "A quiet garden of flowers and gentle little notes.",
    path: "/white-roses",
    paths: ["/white-roses"],
  },
];

function normalizePath(pathname = "/") {
  if (pathname === "/") return pathname;
  return pathname.replace(/\/+$/, "");
}

function stopMatchesPath(stop, pathname) {
  const normalizedPath = normalizePath(pathname);

  return stop.paths.some((candidatePath) => {
    const normalizedCandidate = normalizePath(candidatePath);

    if (normalizedPath === normalizedCandidate) {
      return true;
    }

    return (
      stop.includeChildren &&
      normalizedPath.startsWith(`${normalizedCandidate}/`)
    );
  });
}

export function getBirthdayJourneyVisitedKeys() {
  if (typeof window === "undefined") return [];

  try {
    const storedValue = window.localStorage.getItem(
      BIRTHDAY_JOURNEY_STORAGE_KEY
    );

    if (!storedValue) return [];

    const parsedValue = JSON.parse(storedValue);
    const storedKeys = Array.isArray(parsedValue)
      ? parsedValue
      : parsedValue?.visitedKeys;

    if (!Array.isArray(storedKeys)) return [];

    const validKeys = new Set(birthdayJourneyStops.map((stop) => stop.key));

    return [...new Set(storedKeys)].filter((key) => validKeys.has(key));
  } catch {
    return [];
  }
}

export function saveBirthdayJourneyVisitedKeys(keys) {
  if (typeof window === "undefined") return;

  const validKeys = new Set(birthdayJourneyStops.map((stop) => stop.key));
  const normalizedKeys = [...new Set(keys)].filter((key) =>
    validKeys.has(key)
  );

  try {
    window.localStorage.setItem(
      BIRTHDAY_JOURNEY_STORAGE_KEY,
      JSON.stringify({
        visitedKeys: normalizedKeys,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch {
    // The journey still works during this visit if storage is unavailable.
  }

  window.dispatchEvent(
    new CustomEvent(BIRTHDAY_JOURNEY_EVENT, {
      detail: { visitedKeys: normalizedKeys },
    })
  );
}

export function recordBirthdayJourneyVisit(pathname) {
  if (typeof window === "undefined") return;

  const matchingStop = birthdayJourneyStops.find((stop) =>
    stopMatchesPath(stop, pathname)
  );

  if (!matchingStop) return;

  const currentKeys = getBirthdayJourneyVisitedKeys();

  if (currentKeys.includes(matchingStop.key)) {
    return;
  }

  saveBirthdayJourneyVisitedKeys([...currentKeys, matchingStop.key]);
}

export function isBirthdayJourneyComplete(visitedKeys) {
  const visitedSet = new Set(visitedKeys);

  return birthdayJourneyStops.every((stop) => visitedSet.has(stop.key));
}

export function resetBirthdayJourney() {
  saveBirthdayJourneyVisitedKeys([]);
}
