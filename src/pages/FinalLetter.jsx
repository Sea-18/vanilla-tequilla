import { Link } from "react-router-dom";

export default function FinalLetter() {
  return (
    <main className="final-letter-page">
      <Link to="/" className="final-letter-back-btn">
        ← Back
      </Link>

      <section className="final-letter-card">
        <div className="final-letter-emoji">🕯️</div>

        <p className="final-letter-label">for when you forget why this exists</p>

        <h1>One tiny final letter</h1>

        <div className="final-letter-text">
          <p>hey Vanilla Tequila…</p>

          <p>
            This little website was not made to fix everything.
          </p>

          <p>
            It was made so that on one random hard day, when life feels loud,
            you remember that someone wanted you to smile.
          </p>

          <p>
            Not perfectly. Not forcefully. Just a tiny smile.
          </p>

          <p>
            So take care of yourself. Drink water. Rest when you need to.
            Play your song. Talk to someone when things feel heavy.
          </p>

          <p>
            And please don’t forget — soft people are not weak. They are just
            brave in quieter ways.
          </p>
        </div>

        <div className="final-letter-signature">
          <span>with care,</span>
          <strong>just a hehehehehe guy</strong>
        </div>

        <a
          className="final-letter-song"
          href="https://www.youtube.com/watch?v=3s3BVG798aU"
          target="_blank"
          rel="noreferrer"
        >
          🎵 Play No Way Back
        </a>
      </section>
    </main>
  );
}