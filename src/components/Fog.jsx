import { useWeather } from "../context/WeatherContext";

export default function Fog() {
  const { weather } = useWeather();

  if (weather !== "rain") return null;

  return (
    <>
      <div className="fog fog1"></div>
      <div className="fog fog2"></div>
      <div className="fog fog3"></div>
    </>
  );
}