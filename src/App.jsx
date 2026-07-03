import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Home = React.lazy(() => import("./pages/Home"));
const BirthdayPreview = React.lazy(() => import("./pages/BirthdayPreview"));
const OpenWhen = React.lazy(() => import("./pages/OpenWhen"));
const Wheel = React.lazy(() => import("./pages/Wheel"));
const Tulips = React.lazy(() => import("./pages/Tulips"));
const MemoryWall = React.lazy(() => import("./pages/MemoryWall"));
const Voicemails = React.lazy(() => import("./pages/Voicemails"));
const Cat = React.lazy(() => import("./pages/Cat"));
const Breathing = React.lazy(() => import("./pages/Breathing"));
const Affirmations = React.lazy(() => import("./pages/Affirmations"));
const SecretMessage = React.lazy(() => import("./pages/SecretMessage"));
const FinalLetter = React.lazy(() => import("./pages/FinalLetter"));
const SurpriseRoom = React.lazy(() => import("./pages/SurpriseRoom"));
import BirthdayMusic from "./pages/BirthdayMusic";
import BirthdayPhotocards from "./pages/BirthdayPhotocards";
const Background = React.lazy(() => import("./components/Background"));
const Clouds = React.lazy(() => import("./components/Clouds"));
const Fireflies = React.lazy(() => import("./components/Fireflies"));
const ShootingStars = React.lazy(() => import("./components/ShootingStars"));
const Petals = React.lazy(() => import("./components/Petals"));
const HeartCursor = React.lazy(() => import("./components/HeartCursor"));
const Rain = React.lazy(() => import("./components/Rain"));
const Fog = React.lazy(() => import("./components/Fog"));
const WeatherToggle = React.lazy(() => import("./components/WeatherToggle"));
const Snow = React.lazy(() => import("./components/Snow"));
const GlobalMusicButton = React.lazy(() => import("./components/GlobalMusicButton"));

function LoadingScreen() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#080218",
        color: "white",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      Loading Vanilla Tequila...
    </main>
  );
}

class PageErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: "100vh",
            padding: "40px",
            background: "#080218",
            color: "white",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <h1>Something crashed, but the white screen is fixed.</h1>
          <p style={{ opacity: 0.8 }}>
            Send me this exact error message:
          </p>

          <pre
            style={{
              marginTop: "20px",
              padding: "18px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.1)",
              whiteSpace: "pre-wrap",
            }}
          >
            {String(this.state.error?.message || this.state.error)}
          </pre>
        </main>
      );
    }

    return this.props.children;
  }
}

class SilentVisualBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function VisualLayer({ children }) {
  return (
    <SilentVisualBoundary>
      <Suspense fallback={null}>{children}</Suspense>
    </SilentVisualBoundary>
  );
}

function Page({ children }) {
  return (
    <PageErrorBoundary>
      <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
    </PageErrorBoundary>
  );
}

function App() {
  return (
    <>
      <VisualLayer>
        <Background />
        <ShootingStars />
        <Clouds />
        <Fireflies />
        <Petals />
        <HeartCursor />
        <Rain />
        <Snow />
        <Fog />
        <WeatherToggle />
        <GlobalMusicButton />
      </VisualLayer>

      <Routes>
        <Route
          path="/"
          element={
            <Page>
              <Home />
            </Page>
          }
        />
        <Route path="/birthday-music" element={<BirthdayMusic />} />
        <Route path="/birthday-photocards" element={<BirthdayPhotocards />} />
        <Route
          path="/classic"
          element={
            <Page>
              <Home />
            </Page>
          }
        />

        <Route
          path="/birthday-preview"
          element={
            <Page>
              <BirthdayPreview />
            </Page>
          }
        />

        <Route
          path="/open-when"
          element={
            <Page>
              <OpenWhen />
            </Page>
          }
        />

        <Route
          path="/open-when/:mood"
          element={
            <Page>
              <OpenWhen />
            </Page>
          }
        />

        <Route
          path="/wheel"
          element={
            <Page>
              <Wheel />
            </Page>
          }
        />

        <Route
          path="/tulips"
          element={
            <Page>
              <Tulips />
            </Page>
          }
        />

        <Route
          path="/memories"
          element={
            <Page>
              <MemoryWall />
            </Page>
          }
        />

        <Route
          path="/memory-wall"
          element={
            <Page>
              <MemoryWall />
            </Page>
          }
        />

        <Route
          path="/voicemails"
          element={
            <Page>
              <Voicemails />
            </Page>
          }
        />

        <Route
          path="/cat"
          element={
            <Page>
              <Cat />
            </Page>
          }
        />

        <Route
          path="/breathing"
          element={
            <Page>
              <Breathing />
            </Page>
          }
        />

        <Route
          path="/affirmations"
          element={
            <Page>
              <Affirmations />
            </Page>
          }
        />

        <Route
          path="/secret"
          element={
            <Page>
              <SecretMessage />
            </Page>
          }
        />

        <Route
          path="/final-letter"
          element={
            <Page>
              <FinalLetter />
            </Page>
          }
        />

        <Route
          path="/surprise-room"
          element={
            <Page>
              <SurpriseRoom />
            </Page>
          }
        />
      </Routes>
    </>
  );
}

export default App;