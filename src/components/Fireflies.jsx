import { useWeather } from "../context/WeatherContext";

const fireflies = Array.from({ length: 34 }, (_, index) => {
  return {
    id: index,
    left: (index * 29) % 100,
    top: 18 + ((index * 17) % 72),
    delay: (index % 9) * 0.55,
    duration: 6 + (index % 6),
    size: index % 4 === 0 ? "big" : "small",
  };
});

export default function Fireflies() {
  const { weather } = useWeather();

  if (weather !== "clear") return null;

  return (
    <div className="fireflies">
      {fireflies.map((firefly) => (
        <span
          key={firefly.id}
          className={`firefly ${firefly.size}`}
          style={{
            left: `${firefly.left}%`,
            top: `${firefly.top}%`,
            animationDelay: `${firefly.delay}s`,
            animationDuration: `${firefly.duration}s`,
          }}
        />
      ))}
    </div>
  );
}