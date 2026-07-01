import { useState } from "react";
import { Link } from "react-router-dom";

export default function Wheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [rotation, setRotation] = useState(0);

  const activities = [
    { emoji: "🌸", text: "Buy yourself some flowers because flower deserves you" },
    { emoji: "☕", text: "Drink some water" },
    { emoji: "🎵", text: "Listen to your favorite song(yess sir no way back by enhypen)" },
    { emoji: "🐈", text: "Watch a movie with me hehehehe" },
    { emoji: "🌙", text: "Look at the moon or glaze at ur own pic tonight" },
    { emoji: "😂", text: "Watch one funny reel or just smile for 5 secs" },
    { emoji: "📖", text: "Read one chapter" },
    { emoji: "💌", text: "Text someone you love, hmm who could that be? i wonder lol" },
  ];

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedActivity(null);

    const randomIndex = Math.floor(Math.random() * activities.length);
    const slice = 360 / activities.length;

    const finalRotation =
      rotation + 360 * 6 + (360 - randomIndex * slice);

    setRotation(finalRotation);

    setTimeout(() => {
      setSelectedActivity(activities[randomIndex]);
      setIsSpinning(false);
    }, 5000);
  };

  return (
    <main className="wheel-container">
      <Link className="back-link" to="/">
        ← Back Home
      </Link>

      <h1 className="wheel-title">🎡 Wheel of Happiness</h1>

      <p className="wheel-subtitle">
        Spin and let destiny choose something kind.
      </p>

      <div className="wheel-wrapper">
        <div className="wheel-pointer"></div>

        <div
          className="wheel svg-wheel"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? "transform 5s cubic-bezier(.17,.67,.18,1)"
              : "none",
          }}
        >
          <svg viewBox="0 0 500 500" width="100%" height="100%">
            <defs>
              <linearGradient id="slice1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b48cff" />
                <stop offset="100%" stopColor="#8458f7" />
              </linearGradient>

              <linearGradient id="slice2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8458f7" />
                <stop offset="100%" stopColor="#6c3fe4" />
              </linearGradient>
            </defs>

            {activities.map((item, index) => {
              const start = index * 45;
              const end = start + 45;

              const radius = 210;

              const x1 =
                250 +
                radius *
                  Math.cos(((start - 90) * Math.PI) / 180);

              const y1 =
                250 +
                radius *
                  Math.sin(((start - 90) * Math.PI) / 180);

              const x2 =
                250 +
                radius *
                  Math.cos(((end - 90) * Math.PI) / 180);

              const y2 =
                250 +
                radius *
                  Math.sin(((end - 90) * Math.PI) / 180);

              const emojiAngle = start + 22.5;

              const emojiX =
                250 +
                135 *
                  Math.cos(((emojiAngle - 90) * Math.PI) / 180);

              const emojiY =
                250 +
                135 *
                  Math.sin(((emojiAngle - 90) * Math.PI) / 180);

              return (
                <g key={index}>
                  <path
                    d={`
                      M250 250
                      L ${x1} ${y1}
                      A ${radius} ${radius} 0 0 1 ${x2} ${y2}
                      Z
                    `}
                    fill={index % 2 === 0 ? "url(#slice1)" : "url(#slice2)"}
                    stroke="rgba(255,255,255,.15)"
                    strokeWidth="2"
                  />

                  <text
                    x={emojiX}
                    y={emojiY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="32"
                  >
                    {item.emoji}
                  </text>
                </g>
              );
            })}

            <circle
              cx="250"
              cy="250"
              r="44"
              fill="ffffff"
            />

            <circle
              cx="250"
              cy="250"
              r="20"
              fill="#9d74ff"
              />
          </svg>
        </div>
      </div>

      <button
        className="spin-btn"
        onClick={spinWheel}
        disabled={isSpinning}
      >
        {isSpinning ? "Spinning..." : "✨ Spin the Wheel"}
      </button>

      {selectedActivity && (
        <div className="wheel-result">
          <div className="result-emoji">
            {selectedActivity.emoji}
          </div>

          <h2 className="result-text">
            {selectedActivity.text}
          </h2>

          <p className="result-message">
            Maybe that's exactly what you needed today 💜
          </p>
        </div>
      )}
    </main>
  );
}