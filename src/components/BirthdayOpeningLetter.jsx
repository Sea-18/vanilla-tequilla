import { useEffect, useRef, useState } from "react";
import {
  openingLetterParagraphs,
  openingLetterSignature,
} from "../data/birthdayPersonalization";
import "../styles/birthdayOpeningLetter.css";

const OPENING_ANIMATION_MS = 2100;

export default function BirthdayOpeningLetter({ onEnter }) {
  const [phase, setPhase] = useState("closed");
  const openingTimerRef = useRef(null);
  const letterRef = useRef(null);

  useEffect(() => {
    return () => {
      if (openingTimerRef.current) {
        window.clearTimeout(openingTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (phase !== "open") return undefined;

    const focusTimer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      letterRef.current?.focus({ preventScroll: true });
    }, 90);

    return () => window.clearTimeout(focusTimer);
  }, [phase]);

  function openLetter() {
    if (phase !== "closed") return;

    setPhase("opening");

    openingTimerRef.current = window.setTimeout(() => {
      setPhase("open");
    }, OPENING_ANIMATION_MS);
  }

  const isOpening = phase === "opening";
  const isOpen = phase === "open";

  return (
    <main
      className={`birthday-opening-page birthday-opening-page--${phase}`}
      aria-live="polite"
      aria-busy={isOpening}
    >
      <div className="birthday-opening-ambient" aria-hidden="true">
        <span className="opening-glow opening-glow--one" />
        <span className="opening-glow opening-glow--two" />
        <span className="opening-star opening-star--one">✦</span>
        <span className="opening-star opening-star--two">✧</span>
        <span className="opening-star opening-star--three">✦</span>
        <span className="opening-rose opening-rose--one">🤍</span>
        <span className="opening-rose opening-rose--two">🤍</span>
      </div>

      {!isOpen ? (
        <section
          className={`birthday-opening-envelope-stage ${
            isOpening ? "is-opening" : ""
          }`}
        >
          <p className="birthday-opening-kicker">
            16 AUGUST · FOR VANILLA TEQUILA
          </p>

          <div className="birthday-opening-focus" aria-hidden="true" />

          <div
            className={`birthday-opening-envelope ${
              isOpening ? "is-opening" : ""
            }`}
            aria-hidden="true"
          >
            <div className="birthday-opening-envelope-back" />

            <div className="birthday-opening-paper-peek">
              <div className="birthday-opening-paper-lines" />
              <span>for Vanilla Tequila</span>
              <small>open this first</small>
            </div>

            <div className="birthday-opening-envelope-front" />
            <div className="birthday-opening-envelope-flap" />

            <div className="birthday-opening-seal">
              <span>V</span>
              <i className="seal-crack seal-crack--one" />
              <i className="seal-crack seal-crack--two" />
            </div>

            <div className="birthday-opening-wax-pieces">
              <i />
              <i />
              <i />
            </div>

            <div className="birthday-opening-spark-ring">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="birthday-opening-intro">
            <h1>Before you enter…</h1>

            <p>
              There is one small letter waiting at the door of your birthday
              world.
            </p>

            <button
              type="button"
              className="birthday-opening-primary"
              onClick={openLetter}
              disabled={isOpening}
            >
              {isOpening ? (
                <>
                  <span className="opening-button-dot" aria-hidden="true" />
                  Opening your letter…
                </>
              ) : (
                "Open the first letter 💌"
              )}
            </button>
          </div>

          {isOpening && (
            <p className="birthday-opening-whisper">
              A little patience, birthday girl…
            </p>
          )}
        </section>
      ) : (
        <section className="birthday-opening-letter-shell">
          <article
            ref={letterRef}
            className="birthday-opening-letter"
            tabIndex={-1}
            aria-label="The first birthday letter"
          >
            <div className="birthday-opening-paper-corner birthday-opening-paper-corner--left" />
            <div className="birthday-opening-paper-corner birthday-opening-paper-corner--right" />

            <header>
              <div>
                <p>THE FIRST PAGE</p>
                <small>16 August</small>
              </div>

              <span>for the birthday girl</span>
            </header>

            <div className="birthday-opening-letter-copy">
              {openingLetterParagraphs.map((paragraph, index) => (
                <p
                  key={`${paragraph}-${index}`}
                  style={{ "--opening-line": index }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <footer>
              <div className="birthday-opening-signature">
                <span>{openingLetterSignature.softLine}</span>
                <strong>{openingLetterSignature.name}</strong>
              </div>

              <button
                type="button"
                className="birthday-opening-enter"
                onClick={onEnter}
              >
                Come inside, Vanilla Tequila 🌙
              </button>
            </footer>
          </article>
        </section>
      )}
    </main>
  );
}
