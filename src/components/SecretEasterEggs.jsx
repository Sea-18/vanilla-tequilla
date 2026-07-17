import { useEffect, useRef, useState } from "react";
import { beautifulThingsExperience } from "../data/birthdayPersonalization";
import "../styles/easterEggs.css";
import "../styles/beautifulThings.css";

const charmSecrets = [
  {
    id: "moon",
    icon: "🌙",
    label: "Moon secret",
    title: "Moon Note",
    message:
      "Don’t forget to smile. Even the moon looks softer when you do. 🤍",
    floatingText: "don’t forget to smile",
  },
  {
    id: "rose",
    icon: "🤍",
    label: "White rose secret",
    title: "White Rose Note",
    message:
      "A white rose for the girl who stays soft even when the world gets loud.",
    floatingText: "soft is still strong",
  },
  {
    id: "cat",
    icon: "🐈",
    label: "Cat secret",
    title: "Emergency Cat Message",
    message:
      "Emergency cat reminder: take care of your knees, because without them you’ll be kneething.",
    floatingText: "kneething approved",
  },
  {
    id: "music",
    icon: "🎧",
    label: "Music secret",
    title: "Main Character Track",
    message:
      "Some songs are not just songs. Some songs feel like a tiny scene made only for you.",
    floatingText: "no way back",
  },
];

const typedSecrets = [
  {
    code: "vanilla tequila",
    title: "Secret Code Found",
    message:
      "Vanilla Tequila mode unlocked. This tiny universe was always made just for you.",
    floatingText: "vanilla tequila",
  },
  {
    code: "no way back",
    title: "Lyric Memory Found",
    message:
      "No way back, only forward — main character energy, soft heart edition.",
    floatingText: "no way back",
  },
  {
    code: "kneething",
    title: "Inside Joke Found",
    message:
      "You found the sacred kneething joke. Congratulations, this website officially trusts you.",
    floatingText: "kneething",
  },
  {
    code: "white rose",
    title: "Hidden Rose Found",
    message:
      "A secret white rose appeared because gentle things deserve to be noticed too.",
    floatingText: "white rose",
  },
];

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()}`;
}

export default function SecretEasterEggs() {
  const [activeSecret, setActiveSecret] = useState(null);
  const [floaters, setFloaters] = useState([]);
  const [beautifulThingsOpen, setBeautifulThingsOpen] = useState(false);
  const [selectedScene, setSelectedScene] = useState(null);

  const typedBufferRef = useRef("");
  const toastTimerRef = useRef(null);

  function showFloatingText(text, event) {
    const x = event?.clientX ?? window.innerWidth / 2;
    const y = event?.clientY ?? window.innerHeight / 2;

    const floater = {
      id: createId(),
      text,
      x,
      y,
    };

    setFloaters((current) => [...current, floater]);

    window.setTimeout(() => {
      setFloaters((current) =>
        current.filter((item) => item.id !== floater.id)
      );
    }, 1800);
  }

  function revealSecret(secret, event) {
    setActiveSecret(secret);
    showFloatingText(secret.floatingText, event);

    window.clearTimeout(toastTimerRef.current);

    toastTimerRef.current = window.setTimeout(() => {
      setActiveSecret(null);
    }, 4200);
  }

  function openBeautifulThings() {
    window.clearTimeout(toastTimerRef.current);
    setActiveSecret(null);
    setSelectedScene(null);
    setBeautifulThingsOpen(true);
  }

  function closeBeautifulThings() {
    setBeautifulThingsOpen(false);
    setSelectedScene(null);
  }

  useEffect(() => {
    function handleTypedSecret(event) {
      const tagName = event.target?.tagName?.toLowerCase();

      if (
        tagName === "input" ||
        tagName === "textarea" ||
        event.target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "Escape" && beautifulThingsOpen) {
        closeBeautifulThings();
        return;
      }

      if (beautifulThingsOpen || event.key.length !== 1) return;

      typedBufferRef.current =
        `${typedBufferRef.current}${event.key.toLowerCase()}`.slice(-60);

      if (
        typedBufferRef.current.endsWith(
          beautifulThingsExperience.trigger.toLowerCase()
        )
      ) {
        openBeautifulThings();
        typedBufferRef.current = "";
        return;
      }

      const matchedSecret = typedSecrets.find((secret) =>
        typedBufferRef.current.endsWith(secret.code)
      );

      if (matchedSecret) {
        revealSecret(matchedSecret);
        typedBufferRef.current = "";
      }
    }

    window.addEventListener("keydown", handleTypedSecret);

    return () => {
      window.clearTimeout(toastTimerRef.current);
      window.removeEventListener("keydown", handleTypedSecret);
    };
  }, [beautifulThingsOpen]);

  useEffect(() => {
    if (!beautifulThingsOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [beautifulThingsOpen]);

  return (
    <>
      <div className="secret-eggs" aria-label="Hidden website surprises">
        {charmSecrets.map((secret) => (
          <button
            key={secret.id}
            className="secret-egg-button"
            type="button"
            aria-label={secret.label}
            title="tiny secret"
            onClick={(event) => revealSecret(secret, event)}
          >
            {secret.icon}
          </button>
        ))}
      </div>

      {activeSecret && (
        <aside className="secret-toast">
          <p>{activeSecret.title}</p>
          <span>{activeSecret.message}</span>
        </aside>
      )}

      <div className="secret-floater-layer" aria-hidden="true">
        {floaters.map((floater) => (
          <span
            key={floater.id}
            className="secret-floating-text"
            style={{
              left: `${floater.x}px`,
              top: `${floater.y}px`,
            }}
          >
            {floater.text}
          </span>
        ))}
      </div>

      {beautifulThingsOpen && (
        <div
          className="beautiful-things-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="beautiful-things-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBeautifulThings();
            }
          }}
        >
          <section className="beautiful-things-modal">
            <button
              type="button"
              className="beautiful-things-close"
              aria-label="Close Beautiful Things"
              onClick={closeBeautifulThings}
            >
              ×
            </button>

            <div className="beautiful-things-orbit" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>

            {!selectedScene ? (
              <>
                <header className="beautiful-things-header">
                  <p>{beautifulThingsExperience.eyebrow}</p>
                  <h2 id="beautiful-things-title">
                    {beautifulThingsExperience.title}
                  </h2>
                  <span>{beautifulThingsExperience.intro}</span>
                </header>

                <div className="beautiful-things-scene-grid">
                  {beautifulThingsExperience.scenes.map((scene) => (
                    <button
                      type="button"
                      className="beautiful-things-scene-card"
                      key={scene.id}
                      onClick={() => setSelectedScene(scene)}
                    >
                      <div className="beautiful-things-scene-visual">
                        {scene.poster ? (
                          <img src={scene.poster} alt="" />
                        ) : (
                          <div className="beautiful-things-media-placeholder">
                            <span>{scene.emoji}</span>
                            <small>poster placeholder</small>
                          </div>
                        )}

                        <span className="beautiful-things-scene-number">
                          {scene.number}
                        </span>

                        <i aria-hidden="true">▶</i>
                      </div>

                      <div className="beautiful-things-scene-copy">
                        <strong>{scene.title}</strong>
                        <span>{scene.caption}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <p className="beautiful-things-hint">
                  Secret found by typing “beautiful things”.
                </p>
              </>
            ) : (
              <div className="beautiful-things-player-view">
                <button
                  type="button"
                  className="beautiful-things-back"
                  onClick={() => setSelectedScene(null)}
                >
                  ← Choose the other scene
                </button>

                <header>
                  <p>SCENE {selectedScene.number}</p>
                  <h2 id="beautiful-things-title">{selectedScene.title}</h2>
                  <span>{selectedScene.caption}</span>
                </header>

                <div className="beautiful-things-player-frame">
                  {selectedScene.src ? (
                    <video
                      key={selectedScene.src}
                      src={selectedScene.src}
                      poster={selectedScene.poster || undefined}
                      autoPlay
                      controls
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <div className="beautiful-things-video-placeholder">
                      <span>{selectedScene.emoji}</span>
                      <strong>Video placeholder</strong>
                      <p>
                        Add this clip later in
                        <code>
                          public/story-assets/beautiful-things/
                        </code>
                        and update its <code>src</code> in
                        <code>birthdayPersonalization.js</code>.
                      </p>
                    </div>
                  )}
                </div>

                <p className="beautiful-things-sound-note">
                  The real clip will open with visible controls and its original
                  sound.
                </p>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
