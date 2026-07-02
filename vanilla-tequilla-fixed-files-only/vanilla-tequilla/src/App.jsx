import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import HomeSwitcher from "./pages/HomeSwitcher";
import OpenWhen from "./pages/OpenWhen";
import Wheel from "./pages/Wheel";
import Tulips from "./pages/Tulips";
import MemoryWall from "./pages/MemoryWall";
import Voicemails from "./pages/Voicemails";
import Cat from "./pages/Cat";
import Breathing from "./pages/Breathing";
import Affirmations from "./pages/Affirmations";
import SecretMessage from "./pages/SecretMessage";
import FinalLetter from "./pages/FinalLetter";
import SurpriseRoom from "./pages/SurpriseRoom";

import HeartCursor from "./components/HeartCursor";

import useParallax from "./hooks/useParallax";

function App() {
  useParallax();

  return (
    <>
      <HeartCursor />

      <Routes>
        <Route path="/" element={<HomeSwitcher />} />
        <Route path="/classic" element={<Home />} />
        <Route path="/open-when" element={<OpenWhen />} />
        <Route path="/open-when/:mood" element={<OpenWhen />} />
        <Route path="/wheel" element={<Wheel />} />
        <Route path="/tulips" element={<Tulips />} />
        <Route path="/memories" element={<MemoryWall />} />
        <Route path="/voicemails" element={<Voicemails />} />
        <Route path="/cat" element={<Cat />} />
        <Route path="/breathing" element={<Breathing />} />
        <Route path="/affirmations" element={<Affirmations />} />
        <Route path="/secret" element={<SecretMessage />} />
        <Route path="/final-letter" element={<FinalLetter />} />
        <Route path="/surprise-room" element={<SurpriseRoom />} />
      </Routes>
    </>
  );
}

export default App;
