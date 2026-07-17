import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import BirthdayOpeningLetter from "./BirthdayOpeningLetter";
import useBirthdayJourney from "../hooks/useBirthdayJourney";
import "../styles/birthdayPreview.css";
import "../styles/birthdayJourney.css";

const OPENING_LETTER_STORAGE_KEY = "vanillaOpeningLetterSeen";

const featureCards = [
  {
    icon: "🎧",
    title: "Music Lounge",
    text: "A private little music corner with songs that feel like your different moods.",
    link: "/birthday-music",
  },
  {
    icon: "📸",
    title: "Memory Album",
    text: "Just some pics to express those little moments hehehehe.",
    link: "/birthday-photocards",
  },
  {
    icon: "💚",
    title: "Choose Your Mood",
    text: "Pick how the day feels, and the page changes its music and weather.",
    link: "/choose-mood",
  },
  {
    icon: "🤍",
    title: "White Roses",
    text: "A quiet garden of white roses and gentle little notes.",
    link: "/white-roses",
  },
];

export default function BirthdayPreview() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    stops,
    visitedSet,
    visitedCount,
    totalStops,
    isComplete,
    progressPercent,
  } = useBirthdayJourney();

  const forceOpening =
    new URLSearchParams(location.search).get("opening") === "1";

  const [hasSeenOpening, setHasSeenOpening] = useState(() => {
    if (forceOpening) return false;

    try {
      return localStorage.getItem(OPENING_LETTER_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (forceOpening) {
      setHasSeenOpening(false);
    }
  }, [forceOpening]);

  function enterBirthdayWorld() {
    try {
      localStorage.setItem(OPENING_LETTER_STORAGE_KEY, "true");
    } catch {
      // The birthday world should still open if storage is unavailable.
    }

    setHasSeenOpening(true);

    if (forceOpening) {
      navigate("/birthday-preview", { replace: true });
    }
  }

  if (!hasSeenOpening) {
    return <BirthdayOpeningLetter onEnter={enterBirthdayWorld} />;
  }

  return (
    <main className="birthday-preview-page">
      <section className="birthday-preview-hero">
        <div className="preview-pill">PRIVATE BIRTHDAY BUILD 💚</div>

        <div className="preview-brand">
          <h1>vanilla tequila</h1>
          <p>NOTES FOR YOUR HEART.</p>
        </div>

        <div className="preview-edition-title">Birthday Edition</div>

        <p className="preview-hero-text">
          Well, something special created just for an amazing girl. You know
          whom I am talking about, Miss Sassy Pageant, don’t ya? Hehehehehe.
        </p>
      </section>

      <section className="preview-feature-grid">
        {featureCards.map((feature) => (
          <Link
            to={feature.link}
            className="preview-feature-card"
            key={feature.title}
          >
            <div className="preview-feature-icon">{feature.icon}</div>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
            <span>Open</span>
          </Link>
        ))}
      </section>

      <section className="birthday-journey-panel">
        <div className="birthday-journey-heading">
          <div>
            <p>YOUR BIRTHDAY JOURNEY</p>
            <h2>
              {visitedCount} of {totalStops} corners explored
            </h2>
          </div>

          <span>{Math.round(progressPercent)}%</span>
        </div>

        <div
          className="birthday-journey-progress"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax={totalStops}
          aria-valuenow={visitedCount}
          aria-label={`${visitedCount} of ${totalStops} birthday sections explored`}
        >
          <i style={{ width: `${progressPercent}%` }} />
        </div>

        <div className="birthday-journey-stops">
          {stops.map((stop) => {
            const visited = visitedSet.has(stop.key);

            return (
              <Link
                key={stop.key}
                to={stop.path}
                className={`birthday-journey-stop ${
                  visited ? "is-visited" : ""
                }`}
              >
                <span>{stop.icon}</span>

                <div>
                  <strong>{stop.label}</strong>
                  <small>{visited ? "Explored" : "Still waiting"}</small>
                </div>

                <i aria-hidden="true">{visited ? "✓" : "○"}</i>
              </Link>
            );
          })}
        </div>

        {isComplete ? (
          <Link
            to="/final-letter"
            className="birthday-final-letter-gate is-unlocked"
          >
            <span>💌</span>

            <div>
              <small>THE LAST PAGE IS READY</small>
              <strong>Open your final letter</strong>
              <p>
                You found every main corner. There is one more thing waiting
                for you.
              </p>
            </div>

            <i aria-hidden="true">→</i>
          </Link>
        ) : (
          <div
            className="birthday-final-letter-gate is-locked"
            aria-disabled="true"
          >
            <span>🔒</span>

            <div>
              <small>THE LAST PAGE IS STILL SEALED</small>
              <strong>
                Explore {totalStops - visitedCount} more birthday{" "}
                {totalStops - visitedCount === 1 ? "corner" : "corners"}
              </strong>
              <p>
                The final letter will be waiting here when the journey is
                complete.
              </p>
            </div>

            <i aria-hidden="true">…</i>
          </div>
        )}
      </section>

      <section className="preview-actions">
        <Link to="/">🌙 Back to Classic Home</Link>
        <Link to="/memories">📸 Memories</Link>
        <Link to="/wheel">🎡 Wheel</Link>
        <Link to="/white-roses">🤍 White Roses</Link>
        <Link to="/cat">🐈 Emergency Cat</Link>
        <Link to="/birthday-preview?opening=1">
          💌 Read the first letter again
        </Link>
      </section>
    </main>
  );
}
