import { useWeather } from "../context/WeatherContext";

export default function Background() {
  const { weather } = useWeather();

  return (
    <>
      <div
        className={`vt-background-gradient vt-weather-${weather}`}
        aria-hidden="true"
      />

      <div
        className="vt-static-stars vt-static-stars--near"
        aria-hidden="true"
      />

      <div
        className="vt-static-stars vt-static-stars--far"
        aria-hidden="true"
      />

      <div className="vt-background-glow" aria-hidden="true" />

      <div
        className={`vt-full-moon vt-weather-${weather}`}
        aria-hidden="true"
      />
    </>
  );
}
