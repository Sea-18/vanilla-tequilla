export const PHOTOCARD_UNLOCK_STORAGE_KEY =
  "vanilla-tequila-unlocked-photocards";

export function getUnlockedPhotocards() {
  return [];
}

export function unlockPhotocard() {
  return false;
}

export function isPhotocardUnlocked() {
  return false;
}

export function resetPhotocardUnlocks() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(PHOTOCARD_UNLOCK_STORAGE_KEY);
  }
}