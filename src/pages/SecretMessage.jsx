import { useState } from "react";
import { Link } from "react-router-dom";
import secretMessages from "../data/secretMessages";

export default function SecretMessage() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const currentMessage = secretMessages[messageIndex];

  const generateMessage = () => {
    setRevealed(false);

    setTimeout(() => {
      setMessageIndex((currentIndex) => {
        return (currentIndex + 1) % secretMessages.length;
      });

      setRevealed(true);
    }, 180);
  };

  return (
    <main className="secret-page">
      <Link to="/" className="secret-back-btn">
        ← Back
      </Link>

      <section className="secret-header">
        <h1>💌 Secret Message</h1>
        <p>
          Press the button and receive one tiny hidden reminder from this little
          corner of the internet.
        </p>
      </section>

      <section className={`secret-card ${revealed ? "revealed" : ""}`}>
        {!revealed ? (
          <>
            <div className="secret-envelope">💌</div>

            <h2>A secret message is waiting</h2>

            <p>
              Open it whenever your heart needs something soft, silly, or a
              little comforting.
            </p>
          </>
        ) : (
          <>
            <div className="secret-emoji">{currentMessage.emoji}</div>

            <span className="secret-label">{currentMessage.title}</span>

            <h2>{currentMessage.text}</h2>
          </>
        )}

        <button onClick={generateMessage}>
          {revealed ? "Give me another secret" : "Open secret message"}
        </button>
      </section>

      <section className="secret-mini-row">
        <span>🌙 soft</span>
        <span>😂 silly</span>
        <span>💛 comforting</span>
      </section>

      <p className="secret-footer">
        "Some messages find you exactly when you need them."
      </p>
    </main>
  );
}