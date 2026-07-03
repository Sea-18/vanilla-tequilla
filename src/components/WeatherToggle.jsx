import { useWeather } from "../context/WeatherContext";

export default function WeatherToggle() {
  const { weather, setWeather } = useWeather();

  return (
    <div className="weather-toggle weather-toggle--vertical">
      <button
        className={weather === "clear" ? "active" : ""}
        onClick={() => setWeather("clear")}
        aria-label="Clear weather"
        title="Clear"
      >
        🌙
      </button>

      <button
        className={weather === "rain" ? "active" : ""}
        onClick={() => setWeather("rain")}
        aria-label="Rain weather"
        title="Rain"
      >
        🌧
      </button>

      <button
        className={weather === "snow" ? "active" : ""}
        onClick={() => setWeather("snow")}
        aria-label="Snow weather"
        title="Snow"
      >
        ❄
      </button>
    </div>
  );
}