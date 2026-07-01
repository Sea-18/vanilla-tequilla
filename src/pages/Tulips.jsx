import { useState } from "react";
import { Link } from "react-router-dom";

import Butterflies from "../components/Butterflies";
import tulips from "../data/tulips";

export default function Tulips() {
  const [selectedMessage, setSelectedMessage] = useState(null);

  return (
    <main className="tulips-page">
      <Link to="/" className="tulips-back-btn">
        ← Back
      </Link>

      <section className="tulips-header">
        <h1>🌷 Tulip Garden</h1>
        <p>
          Pick a flower. Every tulip is keeping a tiny piece of kindness.
        </p>
      </section>

      <Butterflies />

      <section className="tulips-field">
        {tulips.map((item, index) => {
          const message = typeof item === "string" ? item : item.message;

          return (
            <button
              key={item.id || index}
              className="tulips-flower"
              onClick={() => setSelectedMessage(message)}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              🌷
            </button>
          );
        })}
      </section>

      {selectedMessage && (
        <>
          <div
            className="tulips-overlay"
            onClick={() => setSelectedMessage(null)}
          ></div>

          <div className="tulips-message">
            <span className="tulips-message-flower">🌷</span>

            <p>{selectedMessage}</p>

            <button onClick={() => setSelectedMessage(null)}>
              Close
            </button>
          </div>
        </>
      )}

      <p className="tulips-quote">
        "Some flowers bloom quietly... just like healing."
      </p>
    </main>
  );
}