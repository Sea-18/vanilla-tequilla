import { useEffect, useMemo, useState } from "react";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import "../styles/photocardStoryModal.css";

export default function PhotocardStoryModal({ card, onClose }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [randomSong, setRandomSong] = useState(null);

  const { playSong } = useMusicPlayer();

  const steps = useMemo(() => card?.story || [], [card]);

  useEffect(() => {
    setStepIndex(0);
    setRandomSong(null);
  }, [card]);

  useEffect(() => {
    if (!card) return;

    document.body.classList.add("story-modal-open");

    return () => {
      document.body.classList.remove("story-modal-open");
    };
  }, [card]);

  useEffect(() => {
    if (!card) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") nextStep();
      if (event.key === "ArrowLeft") previousStep();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!card || steps.length === 0) return null;

  const currentStep = steps[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === steps.length - 1;

  function nextStep() {
    setStepIndex((prev) => (prev === steps.length - 1 ? prev : prev + 1));
  }

  function previousStep() {
    setStepIndex((prev) => (prev === 0 ? prev : prev - 1));
  }

  function pickRandomSong(songs) {
    if (!songs || songs.length === 0) return;

    const selectedSong = songs[Math.floor(Math.random() * songs.length)];
    setRandomSong(selectedSong);

    playSong(selectedSong, songs);
  }

  return (
    <div className="story-modal-backdrop" onClick={onClose}>
<section
  className={`story-modal photocard-modal--player-safe story-theme-${card.storyTheme || "emerald"}`}
  onClick={(event) => event.stopPropagation()}
>
        <div className="story-glow story-glow-one"></div>
        <div className="story-glow story-glow-two"></div>

        <header className="story-modal-header">
          <div>
            <span>{card.type}</span>
            <h2>{card.title}</h2>
          </div>

          <button onClick={onClose} className="story-close-btn">
            ×
          </button>
        </header>

        <div className="story-progress">
          {steps.map((_, index) => (
            <button
              key={index}
              className={index === stepIndex ? "active" : ""}
              onClick={() => setStepIndex(index)}
              aria-label={`Go to story step ${index + 1}`}
            />
          ))}
        </div>

        <article className="story-stage" key={`${card.id}-${stepIndex}`}>
          <span className="story-step-count">
            {String(stepIndex + 1).padStart(2, "0")} /{" "}
            {String(steps.length).padStart(2, "0")}
          </span>

          {currentStep.type === "intro" && (
            <div className="story-intro">
              <div className="story-big-icon">{card.emoji}</div>
              <p>{currentStep.kicker}</p>
              <h3>{currentStep.title}</h3>
              <span>{currentStep.text}</span>
            </div>
          )}

          {currentStep.type === "gallery" && (
            <div className="story-gallery">
              <div className="story-gallery-frame">
                <div className="fake-polaroid one">
                  <span>{currentStep.frames?.[0] || "image 01"}</span>
                </div>
                <div className="fake-polaroid two">
                  <span>{currentStep.frames?.[1] || "image 02"}</span>
                </div>
                <div className="fake-polaroid three">
                  <span>{currentStep.frames?.[2] || "image 03"}</span>
                </div>
              </div>

              <div className="story-copy">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>
              </div>
            </div>
          )}

          {currentStep.type === "video" && (
            <div className="story-video-step">
              <div className="video-placeholder">
                <div className="play-circle">▶</div>
                <span>{currentStep.assetLabel || "video clip placeholder"}</span>
              </div>

              <div className="story-copy">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>
              </div>
            </div>
          )}

          {currentStep.type === "audio" && (
            <div className="story-audio-step">
              <div className="audio-disc">
                <div>{card.emoji}</div>
              </div>

              <div className="audio-panel">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>

                <button className="fake-play-btn">
                  ▶ audio file will go here later
                </button>
              </div>
            </div>
          )}

          {currentStep.type === "randomizer" && (
            <div className="story-randomizer-step">
              <div className="randomizer-disc">
                <span>🎲</span>
              </div>

              <div className="randomizer-panel">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>

                <button
                  className="random-song-btn"
                  onClick={() => pickRandomSong(currentStep.songs)}
                >
                  ✨ Pick a random song
                </button>

                {randomSong && (
                  <div className="random-song-result">
                    <small>now chosen</small>
                    <h4>{randomSong.title}</h4>
                    <p>{randomSong.artist}</p>
                    <span>{randomSong.mood}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep.type === "note" && (
            <div className="story-final-note">
              <div className="white-rose-sticker">♡</div>
              <p>{currentStep.kicker}</p>
              <h3>{currentStep.title}</h3>
              <span>{currentStep.text}</span>
            </div>
          )}
        </article>

        <footer className="story-controls">
          <button onClick={previousStep} disabled={isFirstStep}>
            ← Previous
          </button>

          <span>{isLastStep ? "final note" : "story mode"}</span>

          <button onClick={nextStep} disabled={isLastStep}>
            Next →
          </button>
        </footer>
      </section>
    </div>
  );
}