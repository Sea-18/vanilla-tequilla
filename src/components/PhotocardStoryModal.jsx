import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import "../styles/photocardStoryModal.css";

function normalizeFrame(frame, index) {
  if (typeof frame === "string") {
    return {
      src: "",
      alt: frame,
      label: frame,
    };
  }

  return {
    src: frame?.src || "",
    alt: frame?.alt || frame?.label || "",
    label: frame?.label || frame?.alt || `image ${index + 1}`,
  };
}

function AlbumStoryImage({ frame, index, className }) {
  const normalized = normalizeFrame(frame, index);
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(normalized.src && !failed);

  return (
    <figure
      className={`pc-story-polaroid ${className} ${
        showImage ? "has-image" : "is-placeholder"
      }`}
    >
      {showImage && (
        <img
          src={normalized.src}
          alt={normalized.alt}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}

      {!showImage && (
        <div className="pc-story-photo-placeholder" aria-hidden="true">
          <span>✦</span>
        </div>
      )}

      <figcaption>{normalized.label}</figcaption>
    </figure>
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

  const { playSong } = useMusicPlayer();

  const steps = useMemo(() => card?.story || [], [card]);
  const cardIndex = useMemo(
    () => cards.findIndex((item) => item.id === card?.id),
    [card, cards]
  );

  const safeStepIndex = Math.min(
    stepIndex,
    Math.max(steps.length - 1, 0)
  );

  const currentStep = steps[safeStepIndex];
  const isFirstStep = safeStepIndex === 0;
  const isLastStep = safeStepIndex === steps.length - 1;
  const hasPreviousCard = cardIndex > 0;
  const hasNextCard =
    cardIndex >= 0 && cardIndex < cards.length - 1;

  useEffect(() => {
    setStepIndex(0);
    setRandomSong(null);
  }, [card?.id]);

  useEffect(() => {
    if (!card) return undefined;

    const body = document.body;
    const html = document.documentElement;

    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.classList.add("photocard-story-is-open");
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.classList.remove("photocard-story-is-open");
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
      body.style.paddingRight = previousBodyPaddingRight;
    };
  }, [card]);

  useEffect(() => {
    if (!card) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.altKey && event.key === "ArrowLeft") {
        event.preventDefault();

        if (hasPreviousCard) {
          onCardChange?.(cards[cardIndex - 1]);
        }

        return;
      }

      if (event.altKey && event.key === "ArrowRight") {
        event.preventDefault();

        if (hasNextCard) {
          onCardChange?.(cards[cardIndex + 1]);
        }

        return;
      }

      if (event.key === "ArrowLeft") {
        setStepIndex((current) => Math.max(0, current - 1));
      }

      if (event.key === "ArrowRight") {
        setStepIndex((current) =>
          Math.min(steps.length - 1, current + 1)
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    card,
    cardIndex,
    cards,
    hasNextCard,
    hasPreviousCard,
    onCardChange,
    onClose,
    steps.length,
  ]);

  if (
    !card ||
    steps.length === 0 ||
    !currentStep ||
    typeof document === "undefined"
  ) {
    return null;
  }

  function goToPreviousStep() {
    setStepIndex((current) => Math.max(0, current - 1));
  }

  function goToNextStep() {
    setStepIndex((current) =>
      Math.min(steps.length - 1, current + 1)
    );
  }

  function changeCard(direction) {
    if (!onCardChange || cardIndex < 0) return;

    const nextCard = cards[cardIndex + direction];

    if (nextCard) {
      onCardChange(nextCard);
    }
  }

  function pickRandomSong(songs) {
    if (!Array.isArray(songs) || songs.length === 0) return;

    const nextSong =
      songs[Math.floor(Math.random() * songs.length)];

    setRandomSong(nextSong);
    playSong(nextSong, songs);
  }

  const galleryFrames = currentStep.frames || [];

  const modal = (
    <div
      className="pc-story-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className={`pc-story-shell pc-story-theme-${
          card.storyTheme || "emerald"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-story-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="pc-story-ambient pc-story-ambient-one" />
        <div className="pc-story-ambient pc-story-ambient-two" />

        <header className="pc-story-header">
          <div className="pc-story-heading">
            <span>{card.type}</span>
            <h2 id="pc-story-title">{card.title}</h2>

            {cardIndex >= 0 && cards.length > 1 && (
              <small>
                Card {String(cardIndex + 1).padStart(2, "0")} of{" "}
                {String(cards.length).padStart(2, "0")}
              </small>
            )}
          </div>

          <div className="pc-story-header-actions">
            {cards.length > 1 && (
              <div
                className="pc-story-card-navigation"
                aria-label="Move between photocards"
              >
                <button
                  type="button"
                  disabled={!hasPreviousCard}
                  aria-label="Previous photocard"
                  onClick={() => changeCard(-1)}
                >
                  ‹
                </button>

                <button
                  type="button"
                  disabled={!hasNextCard}
                  aria-label="Next photocard"
                  onClick={() => changeCard(1)}
                >
                  ›
                </button>
              </div>
            )}

            <button
              type="button"
              className="pc-story-close"
              aria-label="Close photocard story"
              onClick={onClose}
            >
              ×
            </button>
          </div>
        </header>

        <nav
          className="pc-story-progress"
          aria-label={`Story step ${safeStepIndex + 1} of ${
            steps.length
          }`}
        >
          {steps.map((_, index) => (
            <button
              type="button"
              key={`${card.id}-step-${index}`}
              className={
                index === safeStepIndex
                  ? "is-current"
                  : index < safeStepIndex
                    ? "is-complete"
                    : ""
              }
              aria-label={`Go to story step ${index + 1}`}
              onClick={() => setStepIndex(index)}
            />
          ))}
        </nav>

        <article
          className={`pc-story-stage pc-story-stage-${currentStep.type}`}
          key={`${card.id}-${safeStepIndex}`}
        >
          <span className="pc-story-step-number">
            {String(safeStepIndex + 1).padStart(2, "0")} /{" "}
            {String(steps.length).padStart(2, "0")}
          </span>

          {currentStep.type === "intro" && (
            <div className="pc-story-centered">
              <div className="pc-story-cover">
                {card.coverImage && (
                  <img
                    src={card.coverImage}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                )}

                <span aria-hidden="true">{card.emoji}</span>
              </div>

              <div className="pc-story-copy pc-story-copy-centered">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>
              </div>
            </div>
          )}

          {currentStep.type === "gallery" && (
            <div className="pc-story-split pc-story-gallery">
              <div className="pc-story-gallery-board">
                <AlbumStoryImage
                  frame={galleryFrames[0] || "image 01"}
                  index={0}
                  className="one"
                />
                <AlbumStoryImage
                  frame={galleryFrames[1] || "image 02"}
                  index={1}
                  className="two"
                />
                <AlbumStoryImage
                  frame={galleryFrames[2] || "image 03"}
                  index={2}
                  className="three"
                />
              </div>

              <div className="pc-story-copy">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>
              </div>
            </div>
          )}

          {currentStep.type === "video" && (
            <div className="pc-story-split pc-story-video-layout">
              {currentStep.src ? (
                <div className="pc-story-video">
                  <video
                    src={currentStep.src}
                    poster={currentStep.poster || undefined}
                    controls
                    playsInline
                    preload="metadata"
                  />
                </div>
              ) : (
                <div className="pc-story-video-placeholder">
                  <span aria-hidden="true">▶</span>
                  <strong>
                    {currentStep.assetLabel ||
                      "video clip placeholder"}
                  </strong>
                </div>
              )}

              <div className="pc-story-copy">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>
              </div>
            </div>
          )}

          {currentStep.type === "audio" && (
            <div className="pc-story-split pc-story-audio-layout">
              <div className="pc-story-record" aria-hidden="true">
                <span>{card.emoji}</span>
              </div>

              <div className="pc-story-copy">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>

                <button
                  type="button"
                  className="pc-story-muted-action"
                  disabled
                >
                  ▶ audio file will go here later
                </button>
              </div>
            </div>
          )}

          {currentStep.type === "randomizer" && (
            <div className="pc-story-split pc-story-randomizer-layout">
              <div
                className="pc-story-randomizer-disc"
                aria-hidden="true"
              >
                <span>🎲</span>
              </div>

              <div className="pc-story-copy pc-story-randomizer-copy">
                <p>{currentStep.kicker}</p>
                <h3>{currentStep.title}</h3>
                <span>{currentStep.text}</span>

                <button
                  type="button"
                  className="pc-story-primary-action"
                  onClick={() => pickRandomSong(currentStep.songs)}
                >
                  ✨ Pick a random song
                </button>

                {randomSong && (
                  <div className="pc-story-song-result">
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
            <div className="pc-story-note">
              <div className="pc-story-note-seal" aria-hidden="true">
                ♡
              </div>

              <p>{currentStep.kicker}</p>
              <h3>{currentStep.title}</h3>
              <span>{currentStep.text}</span>
            </div>
          )}
        </article>

        <footer className="pc-story-footer">
          <button
            type="button"
            disabled={isFirstStep}
            onClick={goToPreviousStep}
          >
            ← Previous
          </button>

          <span>{isLastStep ? "final note" : "story mode"}</span>

          <button
            type="button"
            disabled={isLastStep}
            onClick={goToNextStep}
          >
            Next →
          </button>
        </footer>
      </section>
    </div>
  );

  return createPortal(modal, document.body);
}
