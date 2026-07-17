import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import {
  MOVIE_SCENE_DISCOVERY_STORAGE_KEY,
  getEnabledMovieSceneEasterEggs,
  routeMatchesMovieClue,
} from "../data/movieSceneEasterEggs";
import "../styles/movieSceneEasterEggs.css";

function getSavedDiscoveries() {
  try {
    const saved = window.localStorage.getItem(
      MOVIE_SCENE_DISCOVERY_STORAGE_KEY
    );

    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDiscoveries(ids) {
  try {
    window.localStorage.setItem(
      MOVIE_SCENE_DISCOVERY_STORAGE_KEY,
      JSON.stringify(ids)
    );
  } catch {
    // The easter egg still works during the current visit.
  }
}

export default function MovieSceneEasterEggs() {
  const location = useLocation();
  const {
    currentSong,
    isPlaying,
    pauseSong,
    togglePlay,
  } = useMusicPlayer();

  const scenes = useMemo(() => getEnabledMovieSceneEasterEggs(), []);

  const [activeScene, setActiveScene] = useState(null);
  const [discoveries, setDiscoveries] = useState(getSavedDiscoveries);
  const [clueDismissed, setClueDismissed] = useState(false);

  const typedBufferRef = useRef("");
  const videoRef = useRef(null);
  const resumeMusicRef = useRef(false);

  const discoveredSet = useMemo(
    () => new Set(discoveries),
    [discoveries]
  );

  const routeClue = scenes.find((scene) => {
    if (!routeMatchesMovieClue(scene, location.pathname)) {
      return false;
    }

    if (
      scene.hideClueAfterDiscovery &&
      discoveredSet.has(scene.id)
    ) {
      return false;
    }

    return true;
  });

  function markDiscovered(sceneId) {
    setDiscoveries((current) => {
      if (current.includes(sceneId)) return current;

      const next = [...current, sceneId];
      saveDiscoveries(next);
      return next;
    });
  }

  function openScene(scene) {
    resumeMusicRef.current = Boolean(isPlaying && currentSong);

    if (resumeMusicRef.current) {
      pauseSong();
    }

    markDiscovered(scene.id);
    setActiveScene(scene);
  }

  function closeScene() {
    setActiveScene(null);

    if (resumeMusicRef.current && currentSong) {
      window.setTimeout(() => {
        togglePlay();
      }, 180);
    }

    resumeMusicRef.current = false;
  }

  useEffect(() => {
    setClueDismissed(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleSecretTyping(event) {
      const tagName = event.target?.tagName?.toLowerCase();

      if (
        tagName === "input" ||
        tagName === "textarea" ||
        event.target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "Escape" && activeScene) {
        closeScene();
        return;
      }

      if (activeScene || event.key.length !== 1) return;

      typedBufferRef.current =
        `${typedBufferRef.current}${event.key.toLowerCase()}`.slice(-100);

      const matchedScene = scenes.find((scene) =>
        typedBufferRef.current.endsWith(
          scene.trigger.toLowerCase().trim()
        )
      );

      if (!matchedScene) return;

      typedBufferRef.current = "";
      openScene(matchedScene);
    }

    window.addEventListener("keydown", handleSecretTyping);

    return () => {
      window.removeEventListener("keydown", handleSecretTyping);
    };
  }, [
    activeScene,
    currentSong,
    isPlaying,
    pauseSong,
    scenes,
    togglePlay,
  ]);

  useEffect(() => {
    if (!activeScene) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;

    if (video) {
      video.muted = false;
      video.volume = 1;

      video.play().catch(() => {
        // Controls stay visible when the browser requires a play click.
      });
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeScene]);

  return (
    <>
      {routeClue && !clueDismissed && (
        <aside className="movie-scene-clue" aria-label="Hidden movie clue">
          <div className="movie-scene-clue-icon" aria-hidden="true">
            🎞️
          </div>

          <div>
            <p>A tiny cinema clue</p>
            <span>{routeClue.clueText}</span>
          </div>

          <button
            type="button"
            aria-label="Hide clue"
            onClick={() => setClueDismissed(true)}
          >
            ×
          </button>
        </aside>
      )}

      {activeScene && (
        <div
          className="movie-scene-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="movie-scene-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeScene();
            }
          }}
        >
          <article className="movie-scene-modal">
            <button
              type="button"
              className="movie-scene-close"
              aria-label="Close movie scene"
              onClick={closeScene}
            >
              ×
            </button>

            <div className="movie-scene-film-strip" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>

            <header className="movie-scene-header">
              <p>{activeScene.collectionLabel}</p>

              <div className="movie-scene-title-row">
                <span aria-hidden="true">{activeScene.emoji}</span>

                <div>
                  <small>{activeScene.movieTitle}</small>
                  <h2 id="movie-scene-title">
                    {activeScene.sceneTitle}
                  </h2>
                </div>
              </div>

              <blockquote>{activeScene.message}</blockquote>
            </header>

            <div className="movie-scene-player">
              {activeScene.clipSrc ? (
                <video
                  ref={videoRef}
                  key={activeScene.clipSrc}
                  src={activeScene.clipSrc}
                  poster={activeScene.posterSrc || undefined}
                  autoPlay
                  controls
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(event) => {
                    event.currentTarget.muted = false;
                    event.currentTarget.volume = 1;
                  }}
                />
              ) : (
                <div className="movie-scene-placeholder">
                  {activeScene.posterSrc ? (
                    <img src={activeScene.posterSrc} alt="" />
                  ) : (
                    <span aria-hidden="true">{activeScene.emoji}</span>
                  )}

                  <div>
                    <strong>Movie clip placeholder</strong>
                    <p>
                      Add the real scene later inside
                      <code>
                        public/story-assets/movie-scenes/
                      </code>
                      and fill its path in
                      <code>movieSceneEasterEggs.js</code>.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <footer className="movie-scene-footer">
              <span>
                🔓 Scene discovered · {discoveries.length} found so far
              </span>

              <small>
                The real video will keep its original sound.
              </small>
            </footer>
          </article>
        </div>
      )}
    </>
  );
}
