import { Link } from "react-router-dom";
import { birthdayFeatures, friendProfile } from "../birthdayConfig";
import "../styles/birthdayUpdate.css";

export default function BirthdayUpdate() {
  return (
    <main className="birthday-update-page">
      <section className="birthday-update-hero">
        <div className="birthday-badge">💚 Private birthday preview</div>

        <h1>
          Vanilla Tequila
          <span>Birthday Edition</span>
        </h1>

        <p>
          Emerald lights, white roses, K-pop moments, Harry Potter magic,
          tiny jokes, and a soft little world made just for her.
        </p>

        <div className="birthday-profile-pills">
          <span>💚 {friendProfile.favoriteColor}</span>
          <span>🎧 No Way Back</span>
          <span>🌙 Moonstruck</span>
          <span>🌹 White roses</span>
          <span>🐆 Jaguars</span>
          <span>🐅 Tigers</span>
          <span>⚡ Harry Potter</span>
          <span>🏍️ Bikes</span>
        </div>
      </section>

      <section className="birthday-feature-grid">
        {birthdayFeatures.map((feature) => (
          <article className="birthday-feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
            <span>{feature.status}</span>
          </article>
        ))}
      </section>

      <section className="birthday-quick-links">
        <Link to="/classic">🌙 Classic Home</Link>
        <Link to="/memories">📸 Memories</Link>
        <Link to="/wheel">🎡 Wheel</Link>
        <Link to="/tulips">🌷 Tulips</Link>
        <Link to="/cat">🐈 Cat</Link>
        <Link to="/final-letter">💌 Letter Room</Link>
      </section>
    </main>
  );
}