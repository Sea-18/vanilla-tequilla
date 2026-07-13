import { useMemo } from "react";
import { useWeather } from "../context/WeatherContext";
import "../styles/snowUpgrade.css";

const snowSymbols = ["❄", "❅", "✦", "✧", "•"];

function createSnowflakes(count, layer) {
  return Array.from({ length: count }, (_, index) => {
    const isSpecial = index % 17 === 0;
    const isCrystal = index % 5 === 0;

    return {
      id: `${layer}-${index}`,
      symbol: isSpecial
        ? "🤍"
        : isCrystal
          ? "❄"
          : snowSymbols[index % snowSymbols.length],
      left: Math.random() * 100,
      delay: Math.random() * 12,
      duration: 9 + Math.random() * 15,
      drift: -24 + Math.random() * 48,
      size:
        layer === "near"
          ? 18 + Math.random() * 18
          : layer === "mid"
            ? 10 + Math.random() * 13
            : 5 + Math.random() * 8,
      opacity:
        layer === "near"
          ? 0.72 + Math.random() * 0.25
          : layer === "mid"
            ? 0.56 + Math.random() * 0.3
            : 0.28 + Math.random() * 0.28,
      blur:
        layer === "far"
          ? 1.4 + Math.random() * 1.6
          : layer === "near"
            ? Math.random() * 0.6
            : Math.random() * 0.8,
      rotate: Math.random() * 360,
      special: isSpecial,
    };
  });
}

function createSparkles(count) {
  return Array.from({ length: count }, (_, index) => ({
    id: `sparkle-${index}`,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 5,
    size: 2 + Math.random() * 4,
    opacity: 0.25 + Math.random() * 0.6,
  }));
}

export default function Snow() {
  const { weather } = useWeather();

  const snowflakes = useMemo(
    () => ({
      far: createSnowflakes(48, "far"),
      mid: createSnowflakes(42, "mid"),
      near: createSnowflakes(28, "near"),
    }),
    []
  );

  const sparkles = useMemo(() => createSparkles(30), []);

  if (weather !== "snow") return null;

  return (
    <div className="snow-upgrade" aria-hidden="true">
      <div className="snow-atmosphere" />
      <div className="snow-aurora snow-aurora-one" />
      <div className="snow-aurora snow-aurora-two" />
      <div className="snow-moon-glow" />
      <div className="snow-bottom-glow" />

      <div className="snow-sparkle-field">
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="snow-sparkle"
            style={{
              "--spark-left": `${sparkle.left}%`,
              "--spark-top": `${sparkle.top}%`,
              "--spark-delay": `${sparkle.delay}s`,
              "--spark-size": `${sparkle.size}px`,
              "--spark-opacity": sparkle.opacity,
            }}
          />
        ))}
      </div>

      <div className="snow-layer snow-layer-far">
        {snowflakes.far.map((flake) => (
          <span
            key={flake.id}
            className={flake.special ? "snowflake special" : "snowflake"}
            style={{
              "--left": `${flake.left}%`,
              "--delay": `${flake.delay}s`,
              "--duration": `${flake.duration}s`,
              "--drift": `${flake.drift}px`,
              "--size": `${flake.size}px`,
              "--opacity": flake.opacity,
              "--blur": `${flake.blur}px`,
              "--rotate": `${flake.rotate}deg`,
            }}
          >
            {flake.symbol}
          </span>
        ))}
      </div>

      <div className="snow-layer snow-layer-mid">
        {snowflakes.mid.map((flake) => (
          <span
            key={flake.id}
            className={flake.special ? "snowflake special" : "snowflake"}
            style={{
              "--left": `${flake.left}%`,
              "--delay": `${flake.delay}s`,
              "--duration": `${flake.duration}s`,
              "--drift": `${flake.drift}px`,
              "--size": `${flake.size}px`,
              "--opacity": flake.opacity,
              "--blur": `${flake.blur}px`,
              "--rotate": `${flake.rotate}deg`,
            }}
          >
            {flake.symbol}
          </span>
        ))}
      </div>

      <div className="snow-layer snow-layer-near">
        {snowflakes.near.map((flake) => (
          <span
            key={flake.id}
            className={flake.special ? "snowflake special" : "snowflake"}
            style={{
              "--left": `${flake.left}%`,
              "--delay": `${flake.delay}s`,
              "--duration": `${flake.duration}s`,
              "--drift": `${flake.drift}px`,
              "--size": `${flake.size}px`,
              "--opacity": flake.opacity,
              "--blur": `${flake.blur}px`,
              "--rotate": `${flake.rotate}deg`,
            }}
          >
            {flake.symbol}
          </span>
        ))}
      </div>
    </div>
  );
}