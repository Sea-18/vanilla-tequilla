import { useWeather } from "../context/WeatherContext";

const FIREFLIES = [
  { id: 1, left: 8, top: 72, x: 22, y: -88, size: 4, delay: -2, duration: 11 },
  { id: 2, left: 15, top: 48, x: -18, y: -74, size: 3, delay: -7, duration: 13 },
  { id: 3, left: 23, top: 84, x: 28, y: -102, size: 5, delay: -4, duration: 15 },
  { id: 4, left: 31, top: 62, x: -24, y: -82, size: 3, delay: -10, duration: 12 },
  { id: 5, left: 39, top: 76, x: 19, y: -94, size: 4, delay: -5, duration: 14 },
  { id: 6, left: 47, top: 53, x: -20, y: -70, size: 3, delay: -9, duration: 11.5 },
  { id: 7, left: 54, top: 88, x: 24, y: -110, size: 5, delay: -3, duration: 15.5 },
  { id: 8, left: 62, top: 68, x: -27, y: -86, size: 3, delay: -11, duration: 13.5 },
  { id: 9, left: 70, top: 81, x: 17, y: -96, size: 4, delay: -6, duration: 14.5 },
  { id: 10, left: 78, top: 57, x: -21, y: -76, size: 3, delay: -1, duration: 12.5 },
  { id: 11, left: 86, top: 74, x: 26, y: -92, size: 5, delay: -8, duration: 16 },
  { id: 12, left: 93, top: 45, x: -16, y: -68, size: 3, delay: -12, duration: 13 },
  { id: 13, left: 12, top: 91, x: -20, y: -104, size: 4, delay: -9.5, duration: 15 },
  { id: 14, left: 35, top: 94, x: 23, y: -116, size: 3, delay: -2.5, duration: 16.5 },
  { id: 15, left: 58, top: 96, x: -26, y: -120, size: 4, delay: -7.5, duration: 17 },
  { id: 16, left: 82, top: 92, x: 18, y: -108, size: 3, delay: -4.5, duration: 15.8 },
];

export default function Fireflies() {
  const { weather } = useWeather();

  if (weather !== "clear") return null;

  return (
    <div className="vt-fireflies" aria-hidden="true">
      {FIREFLIES.map((firefly) => (
        <span
          key={firefly.id}
          className="vt-firefly"
          style={{
            "--vt-firefly-left": `${firefly.left}%`,
            "--vt-firefly-top": `${firefly.top}%`,
            "--vt-firefly-x": `${firefly.x}px`,
            "--vt-firefly-y": `${firefly.y}px`,
            "--vt-firefly-size": `${firefly.size}px`,
            "--vt-firefly-delay": `${firefly.delay}s`,
            "--vt-firefly-duration": `${firefly.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
