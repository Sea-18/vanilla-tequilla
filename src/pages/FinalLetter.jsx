import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBirthdayAccess } from "../birthdayConfig";
import { finalLetterContent } from "../data/birthdayPersonalization";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import useBirthdayJourney from "../hooks/useBirthdayJourney";
import "../styles/finalLetter.css";

function wait(milliseconds) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

export default function FinalLetter() {
  const navigate = useNavigate();
  const { fadeOutSong } = useMusicPlayer();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const letterRef = useRef(null);

  const {
    stops,
    visitedSet,
    visitedCount,
    totalStops,
    isComplete,
    progressPercent,
  } = useBirthdayJourney();

  const { previewMode } = getBirthdayAccess();

  useEffect(() => {
    if (!isComplete && !previewMode) return;

    const focusTimer = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      letterRef.current?.focus({ preventScroll: true });
    }, 90);

    return () => {
      window.clearTimeout(focusTimer);
    };
  }, [isComplete, previewMode]);

  async function enterMemeMirror() {
    if (isTransitioning) return;

    setIsTransitioning(true);

    await Promise.all([
      fadeOutSong(1350),
      wait(2100),
    ]);

    navigate(
      previewMode
        ? "/meme-mirror?preview=vanilla-16"
        : "/meme-mirror"
    );
  }

  if (!isComplete && !previewMode) {
    return (
      <main className="final-letter-page final-letter-page--locked">
        <Link to="/birthday-preview" className="final-letter-back-btn">
          ← Back to the birthday world
        </Link>

        <section className="final-letter-lock-card">
          <div className="final-letter-lock-icon">🔒</div>

          <p className="final-letter-label">
            the last page is still sealed
          </p>

          <h1>A few corners are still waiting</h1>

          <p className="final-letter-lock-copy">
            This letter belongs at the end of the journey. Explore the birthday
            world first, then come back when every main corner has been found.
          </p>

          <div className="final-letter-lock-progress-copy">
            <strong>
              {visitedCount} / {totalStops} explored
            </strong>
            <span>{Math.round(progressPercent)}%</span>
          </div>

          <div
            className="final-letter-lock-progress"
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax={totalStops}
            aria-valuenow={visitedCount}
          >
            <i style={{ width: `${progressPercent}%` }} />
          </div>

          <div className="final-letter-lock-stops">
            {stops.map((stop) => {
              const visited = visitedSet.has(stop.key);

              return (
                <Link
                  key={stop.key}
                  to={stop.path}
                  className={visited ? "is-visited" : ""}
                >
                  <span>{stop.icon}</span>

                  <div>
                    <strong>{stop.label}</strong>
                    <small>{visited ? "Explored" : "Go here next"}</small>
                  </div>

                  <i aria-hidden="true">{visited ? "✓" : "→"}</i>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main
      className={`final-letter-page ${
        isTransitioning ? "is-transitioning" : ""
      }`}
    >
      <Link to="/birthday-preview" className="final-letter-back-btn">
        ← Back
      </Link>

      <section
        ref={letterRef}
        className="final-letter-card final-letter-card--bouquet"
        tabIndex={-1}
        aria-label="Final birthday letter"
      >
        {previewMode && !isComplete && (
          <div className="final-letter-preview-badge">
            Private preview mode
          </div>
        )}

        <div className="final-letter-photo-scene">
          <div className="final-letter-card-paper-copy">
            <header className="final-letter-heading">
              <div className="final-letter-heading-meta">
                <p className="final-letter-label">
                  {finalLetterContent.label}
                </p>
                <span>16 August</span>
              </div>

              <h1>{finalLetterContent.title}</h1>

              <div className="final-letter-divider" aria-hidden="true">
                <i />
                <span>✦</span>
                <i />
              </div>
            </header>

            <div className="final-letter-text final-letter-text--scene">
              {finalLetterContent.paragraphs.slice(0, 2).map(
                (paragraph, index) => (
                  <p
                    key={`${paragraph}-${index}`}
                    className={
                      index === 0 ? "final-letter-greeting" : undefined
                    }
                    style={{ "--final-paragraph": index }}
                  >
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </div>
        </div>

        <div className="final-letter-continuation">
          <div className="final-letter-continuation-heading">
            <span aria-hidden="true">✦</span>
            <p>and the rest of what I wanted to tell u…</p>
            <span aria-hidden="true">✦</span>
          </div>

          <div className="final-letter-text final-letter-text--continuation">
            {finalLetterContent.paragraphs.slice(2).map(
              (paragraph, index) => (
                <p
                  key={`${paragraph}-${index + 2}`}
                  style={{ "--final-paragraph": index + 2 }}
                >
                  {paragraph}
                </p>
              )
            )}
          </div>

          <blockquote className="final-letter-emphasis">
            {finalLetterContent.closingEmphasis}
          </blockquote>

          <div className="final-letter-signature">
            <span>{finalLetterContent.signature.softLine}</span>
            <strong>{finalLetterContent.signature.name}</strong>
          </div>

          <button
            type="button"
            className="final-letter-smile-transition"
            onClick={enterMemeMirror}
            disabled={isTransitioning}
          >
            <span>{finalLetterContent.transitionText}</span>
            <i aria-hidden="true">→</i>
          </button>
        </div>
      </section>

      {isTransitioning && (
        <div
          className="final-letter-transition-screen"
          role="status"
          aria-live="polite"
        >
          <div className="final-letter-transition-sparkles" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>

          <p>Okay, birthday girl…</p>
          <h2>Serious mode is officially over.</h2>
          <span>Preparing something extremely unserious ✨</span>

          <div className="final-letter-transition-loader" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
      )}
    </main>
  );
}
