import { useState } from "react";
import { Link } from "react-router-dom";
import { useTypeEffect } from "../useTypeEffect";
import BirthdayTeaser from "../components/BirthdayTeaser";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [selectedMood, setSelectedMood] = useState(null);
  const [envelopeOpening, setEnvelopeOpening] = useState(false);

  const noWayBackUrl = "https://www.youtube.com/watch?v=3s3BVG798aU";

  const moods = [
    {
      emoji: "😭",
      name: "You're crying",
      letter: `hey…

I know today probably felt like too much.

You don't have to be strong right now.

It's okay to feel.

Cry if you need to.

Let it out.

After the storm comes the calm.

I'm here with you. 💛`,
      musicUrl: noWayBackUrl,
    },
    {
      emoji: "😔",
      name: "You feel lonely",
      letter: `hey Vanilla Tequila…

I know the silence feels heavy.

But you're not alone right now.

Someone cared enough to leave this corner of the internet waiting for you.

Reach out if you need to.

Text someone. Call someone.

Or just sit with this for a moment.

You matter. 💌`,
      musicUrl: noWayBackUrl,
    },
    {
      emoji: "😤",
      name: "You're overthinking",
      letter: `hey…

I know your brain created 10 scenarios already.

Most of them won't happen.

Most things we fear never come true.

Take a deep breath.

The story you're telling yourself right now is just that—a story.

Not reality.

You're okay. 🤍`,
      musicUrl: noWayBackUrl,
    },
    {
      emoji: "🌸",
      name: "You need comfort",
      letter: `hey…

I don't have all the answers.

But I know you deserve kindness.

So here it is.

You're doing better than you think.

You're stronger than you realize.

And you're never too broken to be loved.

Rest now. You've earned it. 🌸`,
      musicUrl: noWayBackUrl,
    },
    {
      emoji: "🌙",
      name: "You can't sleep",
      letter: `hey…

I know the night feels endless sometimes.

But sleep will come.

Your body needs rest.

Your mind needs peace.

So take a breath.

Listen to something soft.

Let your thoughts float away like clouds.

Tomorrow is waiting. 🌙`,
      musicUrl: noWayBackUrl,
    },
    {
      emoji: "💛",
      name: "You forgot how amazing you are",
      letter: `hey Vanilla Tequila…

Remember when you…

Actually, you know what?

You've done so many amazing things.

You're kinder than you think.

Braver than you believe.

More loved than you know.

Don't forget that. 💛`,
      musicUrl: noWayBackUrl,
    },
  ];

  const features = [
    {
      emoji: "🎡",
      title: "Wheel of Happiness",
      text: "Spin for comfort activities.",
      path: "/wheel",
    },
    {
      emoji: "🌷",
      title: "Tulip Garden",
      text: "Pick a flower.",
      path: "/tulips",
    },
    {
      emoji: "📸",
      title: "Memory Wall",
      text: "Small jokes and soft reminders.",
      path: "/memories",
    },
    {
      emoji: "🎙️",
      title: "Voicemails",
      text: "Tiny voice-note style comfort messages.",
      path: "/voicemails",
    },
    {
      emoji: "🐈",
      title: "Emergency Cat",
      text: "Cat therapy for dramatic brain moments.",
      path: "/cat",
    },
    {
      emoji: "☁️",
      title: "Breathe With Me",
      text: "A tiny breathing reset for loud moments.",
      path: "/breathing",
    },
    {
      emoji: "🌸",
      title: "Daily Affirmations",
      text: "Soft reminders for difficult moments.",
      path: "/affirmations",
    },
    {
      emoji: "💌",
      title: "Secret Message",
      text: "Open one tiny hidden reminder.",
      path: "/secret",
    },
  ];

  const typedLetter = useTypeEffect(
    selectedMood?.letter || "",
    25,
    envelopeOpening
  );

  const handleMoodClick = (mood) => {
    setSelectedMood(mood);
    setEnvelopeOpening(false);

    setTimeout(() => {
      setOpened(true);

      setTimeout(() => {
        setEnvelopeOpening(true);
      }, 400);
    }, 250);
  };

  const handleClose = () => {
    setOpened(false);
    setEnvelopeOpening(false);
    setSelectedMood(null);
  };

  return (
    <main className={`home ${opened ? "letter-mode" : ""}`}>
      {opened && <div className="letter-focus-overlay"></div>}

      {!opened && (
        <div className="home-content">
          <h1 className="title">🌙 Vanilla Tequila</h1>

          <p className="subtitle">
            A tiny corner of the internet made just for you.
          </p>

          <section className="home-section">
            <div className="section-heading">
              <span>💌</span>
              <h2>Open When...</h2>
              <p>Letters for moments that feel a little too heavy.</p>
            </div>

            <div className="mood-grid">
              {moods.map((mood, index) => (
                <button
                  key={index}
                  className="mood-card"
                  onClick={() => handleMoodClick(mood)}
                >
                  <div className="mood-emoji">{mood.emoji}</div>
                  <div className="mood-name">Open when {mood.name}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="home-section">
            <div className="section-heading">
              <span>✨</span>
              <h2>Little Comfort Corners</h2>
              <p>Small pages for smiles, calm, and tiny emotional resets.</p>
            </div>

            <div className="feature-grid">
              {features.map((feature, index) => (
                <Link key={index} className="menu-card" to={feature.path}>
                  {feature.emoji}
                  <h2>{feature.title}</h2>
                  <p>{feature.text}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="home-section birthday-home-section">
            <BirthdayTeaser />
          </section>

          <p className="home-footer-note">
            made with care by just a hehehehehe guy
            <Link className="home-footer-secret-link" to="/final-letter">
              🕯️
            </Link>
          </p>
        </div>
      )}

      {opened && selectedMood && (
        <div className="envelope-container">
          <div className="opened-mood-label">
            <span>{selectedMood.emoji}</span>
            <p>Open when {selectedMood.name}</p>
          </div>

          <div className={`envelope ${envelopeOpening ? "opening" : ""}`}>
            <div className="envelope-flap"></div>

            <div className="envelope-body"></div>

            <div
              className={`letter-content ${
                envelopeOpening ? "slide-out" : ""
              }`}
            >
              {typedLetter.split("\n").map((line, index) => (
                <p key={index}>{line}</p>
              ))}

              <div className="letter-signature">
                <span>with care,</span>
                <strong>just a hehehehehe guy</strong>
              </div>
            </div>
          </div>

          {envelopeOpening && selectedMood.musicUrl && (
            <a
              className="music-btn"
              href={selectedMood.musicUrl}
              target="_blank"
              rel="noreferrer"
            >
              🎵
            </a>
          )}

          <button className="close-btn" onClick={handleClose}>
            ← back to moods
          </button>
        </div>
      )}
    </main>
  );
}