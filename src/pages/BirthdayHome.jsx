import { Link, useLocation } from "react-router-dom";
import BirthdayIntroLetter from "../components/BirthdayIntroLetter";
import BirthdayCountdown from "../components/BirthdayCountdown";
import { BIRTHDAY_PREVIEW_VALUE } from "../birthdayConfig";

export default function BirthdayHome({ isPreview, isUnlocked }) {
  const location = useLocation();

  const previewQuery = isPreview ? `?preview=${BIRTHDAY_PREVIEW_VALUE}` : "";

  const mainCards = [
    {
      icon: "☁️",
      title: "Open When You Feel",
      text: "Letters for every version of you, whenever you need them.",
      button: "Explore",
      path: "/classic",
      theme: "blue",
    },
    {
      icon: "🎧",
      title: "K-pop Comfort Room",
      text: "Music, lightstick glow, and a tiny concert made just for you.",
      button: "Enter",
      path: `/surprise-room${previewQuery}`,
      theme: "purple",
    },
    {
      icon: "📸",
      title: "Memory Gallery",
      text: "Photocard-style memories, jokes, and soft little reminders.",
      button: "Open",
      path: "/memories",
      theme: "pink",
    },
  ];

  const dockItems = [
    { emoji: "🎡", label: "Wheel", path: "/wheel" },
    { emoji: "🌷", label: "Tulips", path: "/tulips" },
    { emoji: "🐈", label: "Cat", path: "/cat" },
    { emoji: "☁️", label: "Breathe", path: "/breathing" },
    { emoji: "🌸", label: "Affirm", path: "/affirmations" },
    { emoji: "💌", label: "Secret", path: "/secret" },
    { emoji: "🕯️", label: "Letter", path: "/final-letter" },
  ];

  const openBirthdayLetter = () => {
    window.dispatchEvent(new Event("open-birthday-letter"));
  };

  return (
    <main className="birthday-home-page">
      <BirthdayIntroLetter />

      <div className="birthday-cinematic-bg">
        <div className="birthday-stars"></div>
        <div className="birthday-moon"></div>
        <div className="birthday-cloud birthday-cloud-left"></div>
        <div className="birthday-cloud birthday-cloud-right"></div>
        <div className="birthday-spotlight birthday-spotlight-one"></div>
        <div className="birthday-spotlight birthday-spotlight-two"></div>
        <div className="birthday-mountains"></div>
        <div className="birthday-fireflies"></div>
      </div>

      {isPreview && !isUnlocked && (
        <div className="birthday-preview-chip">
          Private birthday preview
        </div>
      )}

      <header className="birthday-home-nav">
        <Link to="/" className="birthday-brand">
          <span>vanilla tequila</span>
          <small>notes for your heart</small>
        </Link>

        <button
          className="birthday-letter-trigger"
          onClick={openBirthdayLetter}
        >
          💌 Birthday Letter
        </button>
      </header>

      <section className="birthday-hero">
        <div className="birthday-hero-envelope">💜</div>

        <h1>Open When...</h1>

        <p>
          A moonlit comfort world, made for every version of you.
          Whenever you need it. Whenever your heart feels loud.
        </p>

        {!isUnlocked && isPreview && (
          <div className="birthday-preview-countdown">
            <span>Real unlock countdown</span>
            <BirthdayCountdown compact />
          </div>
        )}
      </section>

      <section className="birthday-main-cards">
        {mainCards.map((card) => (
          <Link
            key={card.title}
            to={card.path}
            state={{ from: location.pathname }}
            className={`birthday-feature-card ${card.theme}`}
          >
            <div className="birthday-feature-icon">{card.icon}</div>

            <h2>{card.title}</h2>

            <p>{card.text}</p>

            <span>{card.button}</span>
          </Link>
        ))}
      </section>

      <section className="birthday-dock" aria-label="Quick comfort links">
        {dockItems.map((item) => (
          <Link key={item.label} to={item.path} className="birthday-dock-item">
            <span>{item.emoji}</span>
            <small>{item.label}</small>
          </Link>
        ))}
      </section>

      <footer className="birthday-home-footer">
        <span></span>
        <p>Made with care, for you 💜</p>
        <span></span>
      </footer>
    </main>
  );
}