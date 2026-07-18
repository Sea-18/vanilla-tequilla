export const SECRET_PHRASE_SUBMIT_EVENT =
  "vanilla-secret-phrase-submit";

export const SECRET_PHRASE_MATCH_EVENT =
  "vanilla-secret-phrase-match";

export const SECRET_WHISPER_OPEN_EVENT =
  "vanilla-secret-whisper-open";

export function normalizeSecretPhrase(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export function submitSecretPhrase(phrase) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(SECRET_PHRASE_SUBMIT_EVENT, {
      detail: {
        phrase: normalizeSecretPhrase(phrase),
      },
    })
  );
}

export function announceSecretPhraseMatch(detail = {}) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(SECRET_PHRASE_MATCH_EVENT, {
      detail,
    })
  );
}

export function openSecretWhisper(prefill = "") {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(SECRET_WHISPER_OPEN_EVENT, {
      detail: { prefill },
    })
  );
}
