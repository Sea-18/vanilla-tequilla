import { Link } from "react-router-dom";
import { useState } from "react";
import catComforts from "../data/catComforts";

export default function Cat() {
  const [catIndex, setCatIndex] = useState(0);

  const currentCat = catComforts[catIndex];

  const showNextCat = () => {
    setCatIndex((currentIndex) => {
      return (currentIndex + 1) % catComforts.length;
    });
  };

  return (
    <main className="cat-page">
      <Link to="/" className="cat-back-btn">
        ← Back
      </Link>

      <section className="cat-header">
        <h1>🐈 Emergency Cat</h1>
        <p>
          For emotional emergencies, overthinking attacks, and very dramatic
          brain moments.
        </p>
      </section>

      <section className="cat-card">
        <div className="cat-face">{currentCat.emoji}</div>

        <p className="cat-label">Incoming comfort from...</p>

        <h2>{currentCat.name}</h2>

        <p className="cat-message">{currentCat.message}</p>

        <div className="cat-action-box">
          <span>tiny task</span>
          <p>{currentCat.action}</p>
        </div>

        <div className="cat-buttons">
          <button onClick={showNextCat}>Give me another cat</button>

          <a
            href="https://www.youtube.com/watch?v=3s3BVG798aU"
            target="_blank"
            rel="noreferrer"
          >
            🎵 No Way Back
          </a>
        </div>
      </section>

      <section className="cat-mini-grid">
        <div className="cat-mini-card">🐾 breathe</div>
        <div className="cat-mini-card">🌙 slow down</div>
        <div className="cat-mini-card">💛 you matter</div>
      </section>

      <p className="cat-footer">
        "Sometimes therapy is just a tiny cat telling you to calm down."
      </p>
    </main>
  );
}