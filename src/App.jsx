import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import OpenWhen from "./pages/OpenWhen";
import Wheel from "./pages/Wheel";
import Tulips from "./pages/Tulips";

import Background from "./components/Background";
import Clouds from "./components/Clouds";
import Fireflies from "./components/Fireflies";
import ShootingStars from "./components/ShootingStars";
import Petals from "./components/Petals";
import HeartCursor from "./components/HeartCursor";
import Rain from "./components/Rain";
import Fog from "./components/Fog";

import useParallax from "./hooks/useParallax";

function App() {

  useParallax();

  return (
    <>
      {/* Background Effects */}
      <Background />
      <ShootingStars />
      <Clouds />
      <Fireflies />
      <Petals />
      <HeartCursor />
      <Rain />
      <Fog />
      
      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/open-when/:mood" element={<OpenWhen />} />
        <Route path="/wheel" element={<Wheel />} />
        <Route path="/tulips" element={<Tulips />} />
      </Routes>
    </>
  );
}

export default App;