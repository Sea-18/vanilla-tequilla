import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./styles/global.css";
import "./styles/home.css";
import "./styles/cards.css";
import "./styles/envelope.css";
import "./styles/wheel.css";
import "./styles/animations.css";
import "./styles/background.css";
import "./styles/paper.css";
import "./styles/fonts.css";
import "./styles/effects.css";
import "./styles/fireflies.css";
import "./styles/clouds.css";
import "./styles/shootingStars.css";
import "./styles/tulips.css";
import "./styles/butterflies.css";
import "./styles/sparkles.css";
import "./styles/petals.css";
import "./styles/cursor.css";
import "./styles/rain.css";
import "./styles/snow.css";
import "./styles/fog.css";
import "./styles/weather.css";
import "./styles/memorywall.css";
import "./styles/voicemails.css";
import "./styles/cat.css";
import "./styles/breathing.css";
import "./styles/affirmations.css";
import "./styles/secretMessage.css";
import "./styles/globalMusic.css";
import "./styles/finalLetter.css";
import "./styles/birthday.css";
import "./styles/birthdayHome.css";

import { WeatherProvider } from "./context/WeatherContext";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <WeatherProvider>
        <App />
      </WeatherProvider>
    </BrowserRouter>
  </StrictMode>
);