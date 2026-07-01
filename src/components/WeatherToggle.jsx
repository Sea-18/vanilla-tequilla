import { useWeather } from "../context/WeatherContext";

export default function WeatherToggle() {

  const { weather, setWeather } = useWeather();

  return (

    <div className="weather-toggle">

      <button
        className={weather==="clear" ? "active":""}
        onClick={()=>setWeather("clear")}
      >
        🌙 Clear
      </button>

      <button
        className={weather==="rain" ? "active":""}
        onClick={()=>setWeather("rain")}
      >
        🌧 Rain
      </button>

      <button
        className={weather==="snow" ? "active":""}
        onClick={()=>setWeather("snow")}
      >
        ❄ Snow
      </button>

    </div>

  );

}