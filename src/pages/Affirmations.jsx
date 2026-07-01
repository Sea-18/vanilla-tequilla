import { useState } from "react";
import { Link } from "react-router-dom";
import affirmations from "../data/affirmations";

export default function Affirmations() {
  const [index, setIndex] = useState(0);

  const currentAffirmation = affirmations[index];

  const showNextAffirmation = () => {
    setIndex((currentIndex) => {
      return (currentIndex + 1) % affirmations.length;
    });
  };

  return (
    <main className="affirmation-page">
      <Link to="/" className="affirmation-back-btn">
        ← Back
      </Link>

      <section className="affirmation-header">
        <h1>🌸 Daily Affirmations</h1>
        <p>
          Tiny reminders for the days when your brain forgets how loved,
          capable, and soft you are.
        </p>
      </section>

      <section className="affirmation-card">
        <div className="affirmation-emoji">{currentAffirmation.emoji}</div>

        <span className="affirmation-category">
          {currentAffirmation.category}
        </span>

        <h2>{currentAffirmation.text}</h2>

        <button onClick={showNextAffirmation}>
          Give me another one
        </button>
      </section>

      <section className="affirmation-mini-row">
        <span>🌙 breathe</span>
        <span>🌷 grow slowly</span>
        <span>💛 be kind</span>
      </section>

      <p className="affirmation-footer">
        "Repeat it until your heart starts believing it."
      </p>
    </main>
  );
}