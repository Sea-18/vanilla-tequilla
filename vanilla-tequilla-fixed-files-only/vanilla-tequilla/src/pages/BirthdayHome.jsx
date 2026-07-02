import { Link } from "react-router-dom";
import "../styles/birthdayHome.css";

const noWayBackUrl = "https://www.youtube.com/watch?v=3s3BVG798aU";

export default function BirthdayHome() {
  return (
    <main className="birthday-home">
      <div className="birthday-ui">
        <header className="birthday-topbar">
          <div className="brand">
            <h2>vanilla tequila</h2>
            <p>NOTES FOR YOUR HEART</p>
          </div>

          <div className="top-actions">
            <Link to="/final-letter" className="pill-btn">
              💌 Letter
            </Link>

            <a
              href={noWayBackUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-btn"
            >
              ♫ Music
            </a>
          </div>
        </header>

        <section className="hero-section">
          <div className="envelope-icon">💌</div>

          <h1>Open When...</h1>

          <p>
            Letters for every version of you.
            <br />
            Whenever you need them. 💜
          </p>
        </section>

        <section className="main-cards" aria-label="Birthday home features">
          <Link to="/open-when" className="home-card">
            <div className="card-icon">☁️</div>
            <h3>
              Open When
              <br />
              You Feel
            </h3>
            <p>Letters for your different emotions.</p>
            <span>Explore</span>
          </Link>

          <Link to="/wheel" className="home-card purple-card">
            <div className="card-icon">🎡</div>
            <h3>
              Spin the
              <br />
              Wheel
            </h3>
            <p>Let fate decide your letter.</p>
            <span>Spin Now</span>
          </Link>

          <Link to="/surprise-room" className="home-card pink-card">
            <div className="card-icon">🌷</div>
            <h3>Just Because</h3>
            <p>Open a random letter just because.</p>
            <span>Surprise Me</span>
          </Link>
        </section>

        <section className="extra-features" aria-label="More birthday features">
          <Link to="/memories">📸 Memory Gallery</Link>
          <Link to="/tulips">🌷 Tulip Garden</Link>
          <Link to="/cat">🐈 Emergency Cat</Link>
          <Link to="/voicemails">🎧 Voicemails</Link>
        </section>

        <a
          href={noWayBackUrl}
          target="_blank"
          rel="noreferrer"
          className="floating-music"
          aria-label="Play No Way Back"
        >
          ♫
        </a>

        <footer className="birthday-footer">
          <span></span>
          <p>♡ Made with care, for you 💜</p>
          <span></span>
        </footer>
      </div>
    </main>
  );
}
