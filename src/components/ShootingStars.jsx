import { useWeather } from "../context/WeatherContext";

export default function ShootingStars() {
  const { weather } = useWeather();

  if (weather !== "clear") return null;

  return (
    <div className="shooting-stars">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="shooting-star"
          style={{
            top: `${Math.random() * 40}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 5}s`,
          }}
        />
      ))}
    </div>
  );
}