import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
  const location = useLocation();
  const navigate = useNavigate();
  const { fadeOutSong } = useMusicPlayer();
  const [isTransitioning, setIsTransitioning] = useState(false);

  const {
    stops,
    visitedSet,
    visitedCount,
    totalStops,
    isComplete,
    progressPercent,
  } = useBirthdayJourney();

  const previewMode =
    new URLSearchParams(location.search).get("preview") === "1";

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

          <p className="final-letter-label">the last page is still sealed</p>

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

      <section className="final-letter-card">
        {previewMode && !isComplete && (
          <div className="final-letter-preview-badge">
            Private preview mode
          </div>
        )}

        <div className="final-letter-placeholder-badge">
          Personal letter placeholder
        </div>

        <div className="final-letter-emoji">🕯️</div>

        <p className="final-letter-label">{finalLetterContent.label}</p>

        <h1>{finalLetterContent.title}</h1>

        <div className="final-letter-text">
          {finalLetterContent.paragraphs.map((paragraph, index) => (
            <p key={`${paragraph}-${index}`}>{paragraph}</p>
          ))}
        </div>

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
