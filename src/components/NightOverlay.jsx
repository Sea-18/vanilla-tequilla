import { useMemo } from "react";
import { useWeather } from "../context/WeatherContext";
import "../styles/nightOverlay.css";

function createStars(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: `night-star-${index}`,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 1.5 + Math.random() * 3.2,
    delay: Math.random() * 4,
    opacity: 0.35 + Math.random() * 0.55,
  }));
}

function createGlowDots(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: `night-glow-${index}`,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 4 + Math.random() * 7,
    delay: Math.random() * 5,
    duration: 4 + Math.random() * 5,
  }));
}

export default function NightOverlay() {
  const { weather } = useWeather();

  const stars = useMemo(() => createStars(54), []);
  const glowDots = useMemo(() => createGlowDots(18), []);

  if (weather !== "clear" && weather !== "night") return null;

  return (
    <div className="night-overlay" aria-hidden="true">
      <div className="night-overlay-moon">🌙</div>
      <div className="night-emerald-haze night-emerald-haze-one" />
      <div className="night-emerald-haze night-emerald-haze-two" />

      <div className="night-stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="night-star"
            style={{
              "--star-left": `${star.left}%`,
              "--star-top": `${star.top}%`,
              "--star-size": `${star.size}px`,
              "--star-delay": `${star.delay}s`,
              "--star-opacity": star.opacity,
            }}
          />
        ))}
      </div>

      <div className="night-glow-dots">
        {glowDots.map((dot) => (
          <span
            key={dot.id}
            className="night-glow-dot"
            style={{
              "--dot-left": `${dot.left}%`,
              "--dot-top": `${dot.top}%`,
              "--dot-size": `${dot.size}px`,
              "--dot-delay": `${dot.delay}s`,
              "--dot-duration": `${dot.duration}s`,
            }}
          />
        ))}
      </div>

      <span className="night-shooting-star night-shooting-star-one" />
      <span className="night-shooting-star night-shooting-star-two" />
      <span className="night-shooting-star night-shooting-star-three" />
    </div>
  );
}