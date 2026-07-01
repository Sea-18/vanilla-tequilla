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
import "./styles/tulips.css";
import "./styles/sparkles.css";
import "./styles/petals.css";
import "./styles/cursor.css";
import "./styles/rain.css";
import "./styles/fog.css";

import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);