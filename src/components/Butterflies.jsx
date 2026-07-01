import { useWeather } from "../context/WeatherContext";

export default function Butterflies() {
  const { weather } = useWeather();

  if (weather !== "clear") return null;

  return (
    <div className="butterflies">
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className="butterfly"
          style={{
            top: `${10 + Math.random() * 70}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${12 + Math.random() * 8}s`,
          }}
        >
          🦋
        </span>
      ))}
    </div>
  );
}