import { useEffect, useMemo, useRef, useState } from "react";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import "../styles/photocardStoryModal.css";

function normalizeFrame(frame, index) {
  if (typeof frame === "string") {
    return {
      label: frame,
      alt: frame,
      src: "",
    };
  }

  return {
    label: frame?.label || frame?.alt || `image ${index + 1}`,
    alt: frame?.alt || frame?.label || "",
    src: frame?.src || "",
  };
}

function StoryFrame({ frame, index, className }) {
  const normalizedFrame = normalizeFrame(frame, index);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`fake-polaroid ${className} ${
        !normalizedFrame.src || imageFailed ? "is-placeholder" : "has-image"
      }`}
    >
      {normalizedFrame.src && !imageFailed && (
        <img
          src={normalizedFrame.src}
          alt={normalizedFrame.alt}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <span>{normalizedFrame.label}</span>
    </div>
  );
}

export default function PhotocardStoryModal({
  card,
  cards = [],
  onCardChange,
  onClose,
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [randomSong, setRandomSong] = useState(null);

  const touchStartRef = useRef(null);
  const touchTargetWasInteractiveRef = useRef(false);

  const { playSong } = useMusicPlayer();

  const steps = useMemo(() => card?.story || [], [card]);

  const cardIndex = useMemo(
    () => cards.findIndex((item) => item.id === card?.id),
    [card, cards]
  );

  const hasPreviousCard = cardIndex > 0;
  const hasNextCard =
    cardIndex >= 0 && cardIndex < cards.length - 1;

  useEffect(() => {
    setStepIndex(0);
    setRandomSong(null);
  }, [card]);

  useEffect(() => {
    if (!card) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow =
      document.documentElement.style.overflow;
    const previousBodyOverscroll =
      document.body.style.overscrollBehavior;

    document.body.classList.add("story-modal-open");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    return () => {
      document.body.classList.remove("story-modal-open");
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow =
        previousHtmlOverflow;
      document.body.style.overscrollBehavior =
        previousBodyOverscroll;
    };
  }, [card]);

  useEffect(() => {
    if (!card) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.altKey && event.key === "ArrowRight") {
        event.preventDefault();
        changeCard(1);
        return;
      }

      if (event.altKey && event.key === "ArrowLeft") {
        event.preventDefault();
        changeCard(-1);
        return;
      }

      if (event.key === "ArrowRight") {
        setStepIndex((current) =>
          Math.min(current + 1, steps.length - 1)
        );
      }

      if (event.key === "ArrowLeft") {
        setStepIndex((current) => Math.max(current - 1, 0));
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [card, cardIndex, cards, onCardChange, onClose, steps.length]);

  if (!card || steps.length === 0) return null;

  const safeStepIndex = Math.min(
    stepIndex,
    Math.max(steps.length - 1, 0)
  );

  const currentStep = steps[safeStepIndex] || steps[0];
  const isFirstStep = safeStepIndex === 0;
  const isLastStep = safeStepIndex === steps.length - 1;

  function nextStep() {
    setStepIndex((previous) =>
      Math.min(previous + 1, steps.length - 1)
    );
  }

  function previousStep() {
    setStepIndex((previous) => Math.max(previous - 1, 0));
  }

  function changeCard(direction) {
    if (!onCardChange || cardIndex < 0) return;

    const nextIndex = cardIndex + direction;
    const nextCard = cards[nextIndex];

    if (nextCard) {
      onCardChange(nextCard);
    }
  }

  function pickRandomSong(songs) {
    if (!songs || songs.length === 0) return;

    const selectedSong =
      songs[Math.floor(Math.random() * songs.length)];

    setRandomSong(selectedSong);
    playSong(selectedSong, songs);
  }

  function handleTouchStart(event) {
    touchTargetWasInteractiveRef.current = Boolean(
      event.target.closest(
        "button, a, input, textarea, select, video, audio"
      )
    );

    if (touchTargetWasInteractiveRef.current) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function handleTouchEnd(event) {
    if (
      !touchStartRef.current ||
      touchTargetWasInteractiveRef.current
    ) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    touchStartRef.current = null;

    if (
      Math.abs(deltaX) < 55 ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      return;
    }

    if (deltaX < 0) {
      nextStep();
    } else {
      previousStep();
    }
  }

  const galleryFrames = currentStep.frames || [];

  return (
    <div
      className="story-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className={`story-modal photocard-modal--player-safe story-theme-${
          card.storyTheme || "emerald"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="photocard-story-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="story-glow story-glow-one"></div>
        <div className="story-glow story-glow-two"></div>

        <header className="story-modal-header">
          <div className="story-modal-heading">
            <span>{card.type}</span>
            <h2 id="photocard-story-title">{card.title}</h2>

            {cards.length > 1 && cardIndex >= 0 && (
              <small>
                Card {String(cardIndex + 1).padStart(2, "0")} of{" "}
                {String(cards.length).padStart(2, "0")}
              </small>
            )}
          </div>

          <div className="story-header-actions">
            {cards.length > 1 && (
              <div
                className="story-card-switcher"
                aria-label="Move between photocards"
              >
                <button
                  type="button"
                  aria-label="Open previous photocard"
                  disabled={!hasPreviousCard}
                  onClick={() => changeCard(-1)}
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Open next photocard"
                  disabled={!hasNextCard}
                  onClick={() => changeCard(1)}
                >
                  ›
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="story-close-btn"
              aria-label="Close photocard story"
            >
              ×
            </button>
          </div>
        </header>

        <div
          className="story-progress"
          aria-label={`Story step ${safeStepIndex + 1} of ${steps.length}`}
        >
          {steps.map((_, index) => (
            <button
              type="button"
              key={index}
              className={`${index === safeStepIndex ? "active" : ""} ${
                index < safeStepIndex ? "complete" : ""
              }`}
              onClick={() => setStepIndex(index)}
              aria-label={`Go to story step ${index + 1}`}
            />
          ))}
        </div>

        <article
          className="story-stage story-stage--swipeable"
          key={`${card.id}-${safeStepIndex}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <span className="story-step-count">
            {String(safeStepIndex + 1).padStart(2, "0")} /{" "}
            {String(steps.length).padStart(2, "0")}
          </span>

          {currentStep.type === "intro" && (
            <div className="story-intro">
              <div className="story-intro-cover">
                {card.coverImage && (
                  <img
                    src={card.coverImage}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                )}

                <div className="story-big-icon">{card.emoji}</div>
              </div>

              <p>{currentStep.kicker}</p>
              <h3>{currentStep.title}</h3>
              <span>{currentStep.text}</span>
            </div>
          )}

          {currentStep.type === "gallery" && (
            <div className="story-gallery">
              <div className="story-gallery-frame">
                <StoryFrame
                  frame={galleryFrames[0] || "image 01"}
                  index={0}
                  className="one"
                />
                <StoryFrame
                  frame={galleryFrames[1] || "image 02"}
                  index={1}
                  className="two"
                />
                <StoryFrame
                  frame={galleryFrames[2] || "image 03"}
                  index={2}
                  className="three"
                />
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
              {currentStep.src ? (
                <div className="story-real-video">
                  <video
                    src={currentStep.src}
                    poster={currentStep.poster || undefined}
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
              ) : (
                <div className="video-placeholder">
                  <div className="play-circle">▶</div>
                  <span>
                    {currentStep.assetLabel ||
                      "video clip placeholder"}
                  </span>
                </div>
              )}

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

                <button type="button" className="fake-play-btn">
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
                  type="button"
                  className="random-song-btn"
                  onClick={() =>
                    pickRandomSong(currentStep.songs)
                  }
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
          <button
            type="button"
            onClick={previousStep}
            disabled={isFirstStep}
          >
            ← Previous
          </button>

          <span>{isLastStep ? "final note" : "story mode"}</span>

          <button
            type="button"
            onClick={nextStep}
            disabled={isLastStep}
          >
            Next →
          </button>
        </footer>
      </section>
    </div>
  );
}
