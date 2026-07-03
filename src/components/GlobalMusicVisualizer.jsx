import { useMusicPlayer } from "../context/MusicPlayerContext";
import "../styles/globalMusicVisualizer.css";

export default function GlobalMusicVisualizer() {
  const {
    currentSong,
    isPlaying,
    isVisible,
    audioStatus,
    togglePlay,
    stopSong,
    nextSong,
    previousSong,
  } = useMusicPlayer();

  if (!isVisible || !currentSong) return null;

  return (
    <aside className="global-visualizer birthday-player--compact">
      <div className="gv-song-info">
        <div className={isPlaying ? "gv-disc spinning" : "gv-disc"}>
          ♪
        </div>

        <div>
          <p>{currentSong.title}</p>
          <span>{currentSong.artist}</span>
        </div>
      </div>

      <div className={isPlaying ? "gv-bars active" : "gv-bars"}>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="gv-status">
        {audioStatus === "missing" ? "audio file pending" : currentSong.mood}
      </div>

      <div className="gv-controls">
        <button onClick={previousSong} aria-label="Previous song">
          ⏮
        </button>

        <button onClick={togglePlay} aria-label="Play or pause">
          {isPlaying ? "⏸" : "▶"}
        </button>

        <button onClick={nextSong} aria-label="Next song">
          ⏭
        </button>

        <button onClick={stopSong} aria-label="Stop music">
          ✕
        </button>
      </div>
    </aside>
  );
}