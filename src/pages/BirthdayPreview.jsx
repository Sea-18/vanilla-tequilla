import { Link } from "react-router-dom";
import "../styles/birthdayPreview.css";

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
    text: "Soft photo-card memories, tiny notes, and moments kept like little scenes.",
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
    text: "A quiet garden of white roses, gentle notes.",
    link: "/white-roses",
  },
  {
    icon: "🎬",
    title: "Birthday Quiz",
    text: "just a quizzie, find out for yourself.",
    link: "/birthday-quiz",
  },
  {
    icon: "💌",
    title: "Birthday Letter",
    text: "The final letter stays sealed until the birthday moment arrives.",
    link: "/final-letter",
  },
];

export default function BirthdayPreview() {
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
          Well, something special created just for a amazing girl. 
          yk whom am I talking about, Miss.Sassy Pageant? don't ya? hehehehe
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

      <section className="preview-actions">
        <Link to="/">🌙 Back to Classic Home</Link>
        <Link to="/memories">📸 Memories</Link>
        <Link to="/wheel">🎡 Wheel</Link>
        <Link to="/white-roses">🤍 White Roses</Link>
        <Link to="/cat">🐈 Emergency Cat</Link>
      </section>
    </main>
  );
}