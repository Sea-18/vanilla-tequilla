import { useWeather } from "../context/WeatherContext";

export default function Snow() {

  const { weather } = useWeather();

  if (weather !== "snow") return null;

  return (
    <div className="snow">
      {Array.from({ length: 120 }).map((_, i) => (
        <span
          key={i}
          className="flake"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  );
}