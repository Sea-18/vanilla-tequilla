import { useState } from "react";
import { Link } from "react-router-dom";
import { useWeather } from "../context/WeatherContext";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import "../styles/chooseMood.css";

const moods = [
  {
    id: "main-character",
    emoji: "💚",
    title: "Main Character Comeback",
    subtitle: "For the days when she needs stage lights and confidence.",
    weather: "clear",
    gradient: "emerald",
    message:
      "Reminder: soft people can still be powerful. Today is not bigger than her. She gets to walk back into the scene like the chorus just started.",
    songs: ["No Way Back", "Fire", "Halazia"],
    effects: ["emerald glow", "concert lights", "comeback energy"],
  },
  {
    id: "soft-moon",
    emoji: "🌙",
    title: "Soft Moon Night",
    subtitle: "For quiet feelings, slow breathing, and gentle comfort.",
    weather: "clear",
    gradient: "moon",
    message:
      "Some nights do not need solving. Some nights only need softness, music, water, and one tiny reminder that she is still doing okay.",
    songs: ["Moonstruck", "Yellow", "See You Again"],
    effects: ["moonlight", "soft stars", "slow comfort"],
  },
  {
    id: "rain-scene",
    emoji: "🌧️",
    title: "K-drama Rain Scene",
    subtitle: "For dramatic window-staring and almost-confession energy.",
    weather: "rain",
    gradient: "rain",
    message:
      "Cue the rain, cue the OST. Even if today feels heavy, this is still only one scene — not the whole story.",
    songs: ["Moonlight", "I Wanna Be Yours", "All The Stars"],
    effects: ["rain", "OST mood", "cinematic ache"],
  },
  {
    id: "pop-icon",
    emoji: "💖",
    title: "Pop Icon Mode",
    subtitle: "For dramatic entrances, attitude, and Britney-level confidence.",
    weather: "clear",
    gradient: "pink",
    message:
      "Icon behavior only. She does not need permission to be loud, pretty, funny, dramatic, soft, and completely herself.",
    songs: ["Oops!... I Did It Again", "Gimme More", "The Sweet Escape"],
    effects: ["sparkle", "pop girl energy", "main pop moment"],
  },
  {
    id: "comfort",
    emoji: "🤍",
    title: "Comfort Corner",
    subtitle: "For tired days, overthinking, and tiny healing moments.",
    weather: "snow",
    gradient: "comfort",
    message:
      "Eat something, drink water, rest your brain, and stop fighting the whole universe tonight. She deserves softness too.",
    songs: ["Yellow", "Float 2.0", "See You Again"],
    effects: ["white glow", "snow", "safe corner"],
  },
];

function getSongsByTitles(titles) {
  return titles
    .map((title) => birthdayPlaylist.find((song) => song.title === title))
    .filter(Boolean);
}

export default function ChooseMood() {
  const [activeMood, setActiveMood] = useState(moods[0]);
  const { setWeather } = useWeather();
  const { playSong } = useMusicPlayer();

  function chooseMood(mood) {
    setActiveMood(mood);
    setWeather(mood.weather);
  }

  function playMoodMusic() {
    const moodSongs = getSongsByTitles(activeMood.songs);

    if (moodSongs.length > 0) {
      playSong(moodSongs[0], moodSongs);
    }
  }

  const activeSongs = getSongsByTitles(activeMood.songs);

  return (
    <main className={`choose-mood-page mood-${activeMood.gradient}`}>
      <section className="choose-mood-hero">
        <p className="choose-mood-kicker">MOOD SELECTOR</p>

        <h1>Choose Your Mood</h1>

        <p>
          Pick how the day feels, and this little corner changes its music,
          weather, color, and comfort message for her.
        </p>

        <div className="choose-mood-actions">
          <button onClick={playMoodMusic}>▶ Play this mood</button>
          <Link to="/birthday-preview">← Back to Birthday Preview</Link>
        </div>
      </section>

      <section className="mood-layout">
        <div className="mood-list">
          {moods.map((mood) => (
            <button
              key={mood.id}
              className={activeMood.id === mood.id ? "mood-option active" : "mood-option"}
              onClick={() => chooseMood(mood)}
            >
              <span>{mood.emoji}</span>
              <div>
                <strong>{mood.title}</strong>
                <small>{mood.subtitle}</small>
              </div>
            </button>
          ))}
        </div>

        <article className="mood-preview-card">
          <div className="mood-preview-icon">{activeMood.emoji}</div>

          <p className="mood-preview-label">CURRENT MOOD</p>
          <h2>{activeMood.title}</h2>
          <p className="mood-preview-subtitle">{activeMood.subtitle}</p>

          <div className="mood-message-box">
            “{activeMood.message}”
          </div>

          <div className="mood-song-panel">
            <h3>Suggested soundtrack</h3>

            {activeSongs.map((song) => (
              <button
                key={`${song.title}-${song.artist}`}
                onClick={() => playSong(song, activeSongs)}
              >
                <span>♪</span>
                <div>
                  <strong>{song.title}</strong>
                  <small>{song.artist}</small>
                </div>
              </button>
            ))}
          </div>

          <div className="mood-effect-tags">
            {activeMood.effects.map((effect) => (
              <span key={effect}>{effect}</span>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}