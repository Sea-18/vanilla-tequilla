import { useCallback, useEffect, useRef, useState } from "react";

const SCENE_AUDIO_TRACKS = {
  "beautiful-things-one":
    "/story-assets/beautiful-things/scene-one-dialogue-v3.mp3",
  "beautiful-things-two":
    "/story-assets/beautiful-things/scene-two-dialogue-v3.mp3",
};

function formatTime(value) {
  if (!Number.isFinite(value) || value < 0) return "0:00";

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

export default function BeautifulThingsMediaPlayer({ scene }) {
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  const audioSrc = scene?.audioSrc || SCENE_AUDIO_TRACKS[scene?.id] || "";

  const stopMedia = useCallback(() => {
    const video = videoRef.current;
    const audio = audioRef.current;

    video?.pause();
    audio?.pause();

    if (video) video.currentTime = 0;
    if (audio) audio.currentTime = 0;
  }, []);

  useEffect(() => {
    setIsReady(false);
    setIsStarting(false);
    setHasStarted(false);
    setIsPlaying(false);
    setIsMuted(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setErrorMessage("");

    return stopMedia;
  }, [scene?.id, stopMedia]);

  const alignAudio = useCallback((force = false) => {
    const video = videoRef.current;
    const audio = audioRef.current;

    if (!video || !audio) return;

    if (
      force ||
      Math.abs(audio.currentTime - video.currentTime) > 0.22
    ) {
      audio.currentTime = Math.min(
        video.currentTime,
        Number.isFinite(audio.duration)
          ? Math.max(audio.duration - 0.02, 0)
          : video.currentTime
      );
    }

    audio.playbackRate = video.playbackRate;
  }, []);

  const playBoth = useCallback(async () => {
    const video = videoRef.current;
    const audio = audioRef.current;

    if (!video || !audio || !audioSrc) {
      setErrorMessage("The separate sound track could not be found.");
      return;
    }

    setIsStarting(true);
    setErrorMessage("");

    try {
      if (video.ended || video.currentTime >= video.duration) {
        video.currentTime = 0;
      }

      video.muted = true;
      audio.muted = isMuted;
      audio.volume = 1;
      alignAudio(true);

      // Start the dedicated audio element directly inside the click event.
      // This is the same reliable user-gesture pattern used for Meme Mirror.
      await audio.play();

      try {
        await video.play();
      } catch (videoError) {
        audio.pause();
        throw videoError;
      }

      setHasStarted(true);
      setIsPlaying(true);
    } catch {
      video.pause();
      audio.pause();
      setIsPlaying(false);
      setErrorMessage(
        "Sound was blocked. Press Play with sound once more."
      );
    } finally {
      setIsStarting(false);
    }
  }, [alignAudio, audioSrc, isMuted]);

  const togglePlayback = useCallback(async () => {
    const video = videoRef.current;
    const audio = audioRef.current;

    if (!video || !audio) return;

    if (!hasStarted || video.paused) {
      await playBoth();
      return;
    }

    video.pause();
    audio.pause();
    setIsPlaying(false);
  }, [hasStarted, playBoth]);

  const handleSeek = useCallback((event) => {
    const video = videoRef.current;
    const audio = audioRef.current;
    const nextTime = Number(event.target.value);

    if (!video || !Number.isFinite(nextTime)) return;

    video.currentTime = nextTime;
    if (audio) audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    audio.volume = 1;
    setIsMuted(nextMuted);
  }, []);

  const enterFullscreen = useCallback(() => {
    const video = videoRef.current;

    if (!video) return;

    if (video.requestFullscreen) {
      void video.requestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  }, []);

  if (!scene?.src) {
    return (
      <div className="beautiful-things-video-placeholder">
        <span>{scene?.emoji || "🎞️"}</span>
        <strong>This scene could not load</strong>
        <p>Close it once and try opening the scene again.</p>
      </div>
    );
  }

  return (
    <div className="beautiful-things-synced-player">
      <video
        ref={videoRef}
        key={scene.src}
        src={scene.src}
        poster={scene.poster || undefined}
        muted
        playsInline
        preload="metadata"
        onLoadedMetadata={(event) => {
          const nextDuration = event.currentTarget.duration;
          setDuration(Number.isFinite(nextDuration) ? nextDuration : 0);
          setIsReady(true);
        }}
        onCanPlay={() => {
          setIsReady(true);
          setIsBuffering(false);
        }}
        onTimeUpdate={(event) => {
          const time = event.currentTarget.currentTime;
          setCurrentTime(time);

          const audio = audioRef.current;
          if (
            audio &&
            !audio.paused &&
            Math.abs(audio.currentTime - time) > 0.35
          ) {
            audio.currentTime = time;
          }
        }}
        onSeeking={() => alignAudio(true)}
        onRateChange={(event) => {
          const audio = audioRef.current;
          if (audio) {
            audio.playbackRate = event.currentTarget.playbackRate;
          }
        }}
        onWaiting={() => {
          setIsBuffering(true);
          audioRef.current?.pause();
        }}
        onPlaying={() => {
          setIsBuffering(false);
          setIsPlaying(true);
          alignAudio(true);

          const audio = audioRef.current;
          if (hasStarted && audio?.paused) {
            void audio.play().catch(() => {
              setErrorMessage(
                "Press Play with sound to restore the audio."
              );
            });
          }
        }}
        onPause={() => {
          audioRef.current?.pause();
          setIsPlaying(false);
        }}
        onEnded={() => {
          const audio = audioRef.current;
          if (audio) {
            audio.pause();
            audio.currentTime = 0;
          }

          setCurrentTime(duration);
          setIsPlaying(false);
          setHasStarted(false);
        }}
        onError={() => {
          setErrorMessage("The video file could not be loaded.");
          setIsReady(false);
        }}
      />

      <audio
        ref={audioRef}
        key={audioSrc}
        src={audioSrc}
        preload="auto"
        onError={() => {
          setErrorMessage("The separate sound track could not be loaded.");
        }}
      />

      {!hasStarted && (
        <button
          type="button"
          className="beautiful-things-sound-button"
          onClick={playBoth}
          disabled={isStarting || !isReady}
        >
          {isStarting
            ? "Starting sound…"
            : isReady
              ? "▶ Play with sound"
              : "Loading scene…"}
        </button>
      )}

      {hasStarted && (
        <div className="beautiful-things-custom-controls">
          <button
            type="button"
            aria-label={isPlaying ? "Pause scene" : "Play scene"}
            onClick={togglePlayback}
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>

          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.05"
            value={Math.min(currentTime, duration || 0)}
            aria-label="Scene progress"
            onChange={handleSeek}
          />

          <span>{formatTime(duration)}</span>

          <button
            type="button"
            aria-label={isMuted ? "Unmute scene" : "Mute scene"}
            onClick={toggleMute}
          >
            {isMuted ? "🔇" : "🔊"}
          </button>

          <button
            type="button"
            aria-label="Open scene fullscreen"
            onClick={enterFullscreen}
          >
            ⛶
          </button>
        </div>
      )}

      {isBuffering && hasStarted && (
        <div className="beautiful-things-buffering-badge">
          <span /> Buffering…
        </div>
      )}

      {errorMessage && (
        <div className="beautiful-things-audio-error" role="status">
          {errorMessage}
        </div>
      )}
    </div>
  );
}
