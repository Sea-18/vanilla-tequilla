import { useWeather } from "../context/WeatherContext";

export default function Fireflies() {
  const { weather } = useWeather();

  if (weather !== "clear") return null;

  return (
    <div className="fireflies">
      {Array.from({ length: 30 }).map((_, i) => (
        <span
          key={i}
          className="firefly"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${5 + Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}