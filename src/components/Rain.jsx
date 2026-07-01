import { useWeather } from "../context/WeatherContext";

export default function Rain() {
  const { weather } = useWeather();

  if (weather !== "rain") return null;

  return (
    <div className="rain">
      {Array.from({ length: 120 }).map((_, i) => (
        <span
          key={i}
          className="drop"
          style={{
            left: `${Math.random() * 100}%`,
            height: `${12 + Math.random() * 16}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${0.8 + Math.random() * 0.8}s`,
            opacity: `${0.25 + Math.random() * 0.4}`,
          }}
        />
      ))}
    </div>
  );
}