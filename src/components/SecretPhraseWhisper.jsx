import { useEffect, useRef, useState } from "react";
import {
  SECRET_PHRASE_MATCH_EVENT,
  SECRET_WHISPER_OPEN_EVENT,
  normalizeSecretPhrase,
  submitSecretPhrase,
} from "../utils/secretPhraseEvents";
import "../styles/secretPhraseWhisper.css";

export default function SecretPhraseWhisper() {
  const [isOpen, setIsOpen] = useState(false);
  const [phrase, setPhrase] = useState("");
  const [status, setStatus] = useState("idle");

  const inputRef = useRef(null);
  const resultTimerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const pendingPhraseRef = useRef("");

  function clearTimers() {
    window.clearTimeout(resultTimerRef.current);
    window.clearTimeout(closeTimerRef.current);
  }

  function openWhisper(prefill = "") {
    clearTimers();
    setPhrase(prefill);
    setStatus("idle");
    setIsOpen(true);
  }

  function closeWhisper() {
    clearTimers();
    pendingPhraseRef.current = "";
    setIsOpen(false);
    setPhrase("");
    setStatus("idle");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const normalizedPhrase = normalizeSecretPhrase(phrase);

    if (!normalizedPhrase) {
      inputRef.current?.focus();
      return;
    }

    clearTimers();
    pendingPhraseRef.current = normalizedPhrase;
    setStatus("listening");

    resultTimerRef.current = window.setTimeout(() => {
      setStatus("quiet");
      inputRef.current?.select();
    }, 700);

    submitSecretPhrase(normalizedPhrase);
  }

  useEffect(() => {
    function handleOpen(event) {
      openWhisper(event.detail?.prefill ?? "");
    }

    function handleMatch(event) {
      const matchedPhrase = normalizeSecretPhrase(
        event.detail?.phrase
      );

      if (
        pendingPhraseRef.current &&
        matchedPhrase &&
        matchedPhrase !== pendingPhraseRef.current
      ) {
        return;
      }

      clearTimers();
      setStatus("found");

      closeTimerRef.current = window.setTimeout(() => {
        closeWhisper();
      }, 260);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape" && isOpen) {
        closeWhisper();
      }
    }

    window.addEventListener(
      SECRET_WHISPER_OPEN_EVENT,
      handleOpen
    );
    window.addEventListener(
      SECRET_PHRASE_MATCH_EVENT,
      handleMatch
    );
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimers();
      window.removeEventListener(
        SECRET_WHISPER_OPEN_EVENT,
        handleOpen
      );
      window.removeEventListener(
        SECRET_PHRASE_MATCH_EVENT,
        handleMatch
      );
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 90);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="secret-whisper-launcher"
        aria-label="Whisper a secret phrase"
        title="Some words are meant to be whispered"
        onClick={() => openWhisper()}
      >
        <span aria-hidden="true">✦</span>
      </button>

      {isOpen && (
        <div
          className="secret-whisper-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="secret-whisper-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeWhisper();
            }
          }}
        >
          <section className="secret-whisper-card">
            <button
              type="button"
              className="secret-whisper-close"
              aria-label="Close secret phrase"
              onClick={closeWhisper}
            >
              ×
            </button>

            <div
              className="secret-whisper-symbol"
              aria-hidden="true"
            >
              ✦
            </div>

            <p>A quiet corner of the website</p>

            <h2 id="secret-whisper-title">
              Some words are meant to be whispered.
            </h2>

            <span>
              Type the phrase you think this little world is
              waiting to hear.
            </span>

            <form onSubmit={handleSubmit}>
              <label htmlFor="secret-whisper-input">
                Secret phrase
              </label>

              <div className="secret-whisper-input-shell">
                <input
                  ref={inputRef}
                  id="secret-whisper-input"
                  value={phrase}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck="false"
                  placeholder="whisper it here…"
                  onChange={(event) => {
                    setPhrase(event.target.value);

                    if (status !== "idle") {
                      setStatus("idle");
                    }
                  }}
                />

                <button
                  type="submit"
                  aria-label="Whisper phrase"
                  disabled={status === "listening"}
                >
                  →
                </button>
              </div>
            </form>

            <div
              className={`secret-whisper-status is-${status}`}
              aria-live="polite"
            >
              {status === "listening" &&
                "The website is listening…"}

              {status === "quiet" &&
                "Nothing stirred. Maybe the clue meant something else."}

              {status === "found" &&
                "Something hidden just woke up ✨"}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
