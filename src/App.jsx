import {
  Suspense,
  lazy,
  useEffect,
} from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import BirthdayLaunch from "./pages/BirthdayLaunch";
import BirthdayPreview from "./pages/BirthdayPreview";
import NightOverlay from "./components/NightOverlay";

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
import GlobalMusicVisualizer from "./components/GlobalMusicVisualizer";
import SecretEasterEggs from "./components/SecretEasterEggs";
import MovieSceneEasterEggs from "./components/MovieSceneEasterEggs";
import BirthdayAccessGate from "./components/BirthdayAccessGate";

import { WeatherProvider } from "./context/WeatherContext";
import { MusicPlayerProvider } from "./context/MusicPlayerContext";

import { getBirthdayAccess } from "./birthdayConfig";
import { recordBirthdayJourneyVisit } from "./data/birthdayJourney";
import useParallax from "./hooks/useParallax";

import "./App.css";
import "./styles/pageTransitions.css";
import "./styles/mobileFinalPolish.css";

const BirthdayMusic = lazy(() => import("./pages/BirthdayMusic"));
const BirthdayPhotocards = lazy(() =>
  import("./pages/BirthdayPhotocards")
);
const OpenWhen = lazy(() => import("./pages/OpenWhen"));
const Wheel = lazy(() => import("./pages/Wheel"));
const Tulips = lazy(() => import("./pages/Tulips"));
const MemoryWall = lazy(() => import("./pages/MemoryWall"));
const Voicemails = lazy(() => import("./pages/Voicemails"));
const Cat = lazy(() => import("./pages/Cat"));
const Breathing = lazy(() => import("./pages/Breathing"));
const Affirmations = lazy(() => import("./pages/Affirmations"));
const SecretMessage = lazy(() => import("./pages/SecretMessage"));
const FinalLetter = lazy(() => import("./pages/FinalLetter"));
const SurpriseRoom = lazy(() => import("./pages/SurpriseRoom"));
const ChooseMood = lazy(() => import("./pages/ChooseMood"));
const WhiteRoses = lazy(() => import("./pages/WhiteRoses"));
const MemeMirror = lazy(() => import("./pages/MemeMirror"));

function VisualLayer({ children }) {
  return (
    <div
      className="visual-layer"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

function WeatherOverlayLayer({ children }) {
  return (
    <div
      className="weather-overlay-layer"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

function PageLayer({ children }) {
  return (
    <div
      className="page-layer"
      style={{
        position: "relative",
        zIndex: 10,
        minHeight: "100vh",
      }}
    >
      {children}
    </div>
  );
}

function BirthdayOnly({ children }) {
  return <BirthdayAccessGate>{children}</BirthdayAccessGate>;
}

function RouteLoading() {
  return (
    <div className="route-loading-screen" role="status" aria-live="polite">
      <span aria-hidden="true">✦</span>
      <p>Opening this little corner…</p>
    </div>
  );
}

function getRouteClass(pathname) {
  if (pathname === "/") return "home";

  return pathname
    .replace("/", "")
    .replaceAll("/", "-")
    .replaceAll("_", "-");
}

function AppRoutes({ location }) {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/classic" element={<Home />} />
        <Route path="/birthday-launch" element={<BirthdayLaunch />} />

        <Route
          path="/birthday-preview"
          element={
            <BirthdayOnly>
              <BirthdayPreview />
            </BirthdayOnly>
          }
        />
        <Route
          path="/birthday-music"
          element={
            <BirthdayOnly>
              <BirthdayMusic />
            </BirthdayOnly>
          }
        />
        <Route
          path="/birthday-photocards"
          element={
            <BirthdayOnly>
              <BirthdayPhotocards />
            </BirthdayOnly>
          }
        />
        <Route
          path="/choose-mood"
          element={
            <BirthdayOnly>
              <ChooseMood />
            </BirthdayOnly>
          }
        />
        <Route
          path="/white-roses"
          element={
            <BirthdayOnly>
              <WhiteRoses />
            </BirthdayOnly>
          }
        />

        <Route path="/open-when" element={<OpenWhen />} />
        <Route path="/open-when/:mood" element={<OpenWhen />} />
        <Route path="/wheel" element={<Wheel />} />
        <Route path="/tulips" element={<Tulips />} />
        <Route path="/memories" element={<MemoryWall />} />
        <Route path="/memory-wall" element={<MemoryWall />} />
        <Route path="/voicemails" element={<Voicemails />} />
        <Route path="/cat" element={<Cat />} />
        <Route path="/breathing" element={<Breathing />} />
        <Route path="/affirmations" element={<Affirmations />} />
        <Route path="/secret" element={<SecretMessage />} />

        <Route
          path="/final-letter"
          element={
            <BirthdayOnly>
              <FinalLetter />
            </BirthdayOnly>
          }
        />
        <Route
          path="/surprise-room"
          element={
            <BirthdayOnly>
              <SurpriseRoom />
            </BirthdayOnly>
          }
        />
        <Route
          path="/meme-mirror"
          element={
            <BirthdayOnly>
              <MemeMirror />
            </BirthdayOnly>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  const location = useLocation();
  const routeClass = getRouteClass(location.pathname);

  useParallax();

  useEffect(() => {
    const { canEnterBirthdayWorld } = getBirthdayAccess();

    if (canEnterBirthdayWorld) {
      recordBirthdayJourneyVisit(location.pathname);
    }
  }, [location.pathname, location.search]);

  return (
    <WeatherProvider>
      <MusicPlayerProvider>
        <div className={`app-weather-route app-weather-route--${routeClass}`}>
          <VisualLayer>
            <Background />
            <ShootingStars />
            <Clouds />
            <Fireflies />
            <Petals />
            <HeartCursor />
          </VisualLayer>

          <PageLayer>
            <WeatherToggle />
            <SecretEasterEggs />
            <MovieSceneEasterEggs />

            <div className="page-transition-shell" key={location.pathname}>
              <AppRoutes location={location} />
            </div>

            <WeatherOverlayLayer>
              <NightOverlay />
              <Rain />
              <Snow />
              <Fog />
            </WeatherOverlayLayer>
          </PageLayer>

          <GlobalMusicVisualizer />
        </div>
      </MusicPlayerProvider>
    </WeatherProvider>
  );
}

export default App;
