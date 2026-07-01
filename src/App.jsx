import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import OpenWhen from "./pages/OpenWhen";
import Wheel from "./pages/Wheel";
import Tulips from "./pages/Tulips";
import MemoryWall from "./pages/MemoryWall";
import Voicemails from "./pages/Voicemails";
import Cat from "./pages/Cat";
import Breathing from "./pages/Breathing";
import Affirmations from "./pages/Affirmations";
import SecretMessage from "./pages/SecretMessage";

import Background from "./components/Background";
import Clouds from "./components/Clouds";
import Fireflies from "./components/Fireflies";
import ShootingStars from "./components/ShootingStars";
import Petals from "./components/Petals";
import HeartCursor from "./components/HeartCursor";
import Rain from "./components/Rain";
import Fog from "./components/Fog";
import WeatherToggle from "./components/WeatherToggle";
import Snow from "./components/Snow";

import useParallax from "./hooks/useParallax";

function App() {
  useParallax();

  return (
    <>
      <Background />
      <ShootingStars />
      <Clouds />
      <Fireflies />
      <Petals />
      <HeartCursor />
      <Rain />
      {/* <Snow /> */}
      <Fog />
      <WeatherToggle />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/open-when/:mood" element={<OpenWhen />} />
        <Route path="/wheel" element={<Wheel />} />
        <Route path="/tulips" element={<Tulips />} />
        <Route path="/memories" element={<MemoryWall />} />
        <Route path="/voicemails" element={<Voicemails />} />
        <Route path="/cat" element={<Cat />} />
        <Route path="/breathing" element={<Breathing />} />
        <Route path="/affirmations" element={<Affirmations />} />
        <Route path="/secret" element={<SecretMessage />} />
      </Routes>
    </>
  );
}

export default App;