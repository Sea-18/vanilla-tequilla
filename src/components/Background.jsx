import { useWeather } from "../context/WeatherContext";

export default function Background() {
  const { weather } = useWeather();

  return (
    <>
      <div className={`background-gradient ${weather}`}></div>

      <div className="stars"></div>
      <div className="stars2"></div>

      <div className="glow"></div>

      <div className={`moon ${weather}`}></div>
    </>
  );
}