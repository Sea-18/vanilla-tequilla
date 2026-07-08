import { Link } from "react-router-dom";
import "../styles/birthdayPreview.css";

const featureCards = [
  {
   icon: "🎧",
   title: "K-pop Music Player",
   text: "No Way Back, Moonstruck, Britney vibes, floating lyrics, CD spin, and concert lights.",
   tag: "Open feature",
   link: "/birthday-music",
  },
 {
  icon: "📸",
  title: "Photocard Album",
  text: "Flip-card memories, emerald foil shine, white rose details, and unlockable photocards.",
  tag: "Open feature",
  link: "/birthday-photocards",
},
{
  icon: "💚",
  title: "Choose Your Mood",
  text: "Each mood changes visuals, music suggestions, comforting messages, and tiny effects.",
  tag: "Open feature",
  link: "/choose-mood",
},
{
  icon: "🤍",
  title: "White Roses",
  text: "A soft rose garden with hidden messages, calm music, and personal image spaces.",
  tag: "Open feature",
  link: "/white-roses",
},
{
  icon: "🎬",
  title: "Birthday Quiz",
  text: "A K-pop and K-drama personality mini-game that reveals her birthday universe.",
  tag: "Open feature",
  link: "/birthday-quiz",
},
  {
    icon: "💌",
    title: "Birthday Letter",
    text: "A sealed emerald letter reveal that opens beautifully on 16 Aug 2026.",
    tag: "Main surprise",
  },
];

const personalDetails = [
  "Emerald green",
  "No Way Back",
  "Moonstruck",
  "Britney Spears",
  "White roses",
  "Jaguars",
  "Tigers",
  "Bikes",
  "Harry Potter",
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

        <div className="preview-edition-title">
          Birthday Edition
        </div>

        <p className="preview-hero-text">
          A hidden birthday update with K-pop lights, emerald glow, white roses,
          magical details, tiny jokes, and soft comfort corners made just for her.
        </p>

        <div className="preview-detail-cloud">
          {personalDetails.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

<section className="preview-feature-grid">
  {featureCards.map((feature) => {
    const CardTag = feature.link ? Link : "article";

    return (
      <CardTag
        to={feature.link}
        className="preview-feature-card"
        key={feature.title}
      >
        <div className="preview-feature-icon">{feature.icon}</div>
        <h2>{feature.title}</h2>
        <p>{feature.text}</p>
        <span>{feature.tag}</span>
      </CardTag>
    );
  })}
</section>

      <section className="preview-joke-vault">
        <h2>Inside Joke Vault</h2>
        <p>
          Hidden unlocks planned for Tata Consultancy Cervices, the kneething
          joke, and the legendary “never eats dinner” reminder.
        </p>
      </section>

      <section className="preview-actions">
        <Link to="/">🌙 Back to Classic Home</Link>
        <Link to="/memories">📸 Current Memories</Link>
        <Link to="/wheel">🎡 Wheel</Link>
        <Link to="/tulips">🌷 Tulips</Link>
        <Link to="/cat">🐈 Emergency Cat</Link>
      </section>
    </main>
  );
}