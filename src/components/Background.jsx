import { useWeather } from "../context/WeatherContext";

const AMBIENT_STARS = [
  { id: 1, left: 7, top: 13, size: 2.2, delay: -1.2, duration: 6.8 },
  { id: 2, left: 14, top: 39, size: 1.5, delay: -4.1, duration: 8.2 },
  { id: 3, left: 21, top: 20, size: 2.8, delay: -2.7, duration: 7.6 },
  { id: 4, left: 29, top: 61, size: 1.7, delay: -5.4, duration: 9.1 },
  { id: 5, left: 36, top: 11, size: 1.4, delay: -3.5, duration: 7.9 },
  { id: 6, left: 43, top: 33, size: 2.4, delay: -6.2, duration: 8.8 },
  { id: 7, left: 49, top: 72, size: 1.6, delay: -2.1, duration: 7.2 },
  { id: 8, left: 56, top: 18, size: 2.1, delay: -5.7, duration: 9.4 },
  { id: 9, left: 63, top: 47, size: 1.4, delay: -1.8, duration: 8.5 },
  { id: 10, left: 69, top: 9, size: 2.6, delay: -4.6, duration: 7.4 },
  { id: 11, left: 75, top: 67, size: 1.8, delay: -6.8, duration: 9.2 },
  { id: 12, left: 82, top: 29, size: 1.5, delay: -3.1, duration: 8.1 },
  { id: 13, left: 89, top: 55, size: 2.5, delay: -5.2, duration: 7.8 },
  { id: 14, left: 95, top: 17, size: 1.4, delay: -2.4, duration: 9.5 },
  { id: 15, left: 11, top: 79, size: 2.3, delay: -6.1, duration: 8.6 },
  { id: 16, left: 25, top: 88, size: 1.5, delay: -3.8, duration: 7.7 },
  { id: 17, left: 39, top: 82, size: 2.0, delay: -5.8, duration: 9.0 },
  { id: 18, left: 58, top: 91, size: 1.6, delay: -1.5, duration: 8.3 },
  { id: 19, left: 73, top: 84, size: 2.2, delay: -4.4, duration: 7.5 },
  { id: 20, left: 91, top: 76, size: 1.5, delay: -6.5, duration: 9.3 },
];

export default function Background() {
  const { weather } = useWeather();

  return (
    <>
      <div
        className={`vt-stable-background vt-weather-${weather}`}
        aria-hidden="true"
      />

      <div
        className="vt-stable-stars vt-stable-stars--near"
        aria-hidden="true"
      />

      <div
        className="vt-stable-stars vt-stable-stars--far"
        aria-hidden="true"
      />

      <div
        className={`vt-ambient-stars vt-weather-${weather}`}
        aria-hidden="true"
      >
        {AMBIENT_STARS.map((star) => (
          <span
            key={star.id}
            className="vt-ambient-star"
            style={{
              "--vt-star-left": `${star.left}%`,
              "--vt-star-top": `${star.top}%`,
              "--vt-star-size": `${star.size}px`,
              "--vt-star-delay": `${star.delay}s`,
              "--vt-star-duration": `${star.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="vt-stable-glow" aria-hidden="true" />

      <div
        className={`vt-stable-full-moon vt-weather-${weather}`}
        aria-hidden="true"
      />
    </>
  );
}
