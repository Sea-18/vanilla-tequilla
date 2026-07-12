import { useState } from "react";
import { Link } from "react-router-dom";
import { useWeather } from "../context/WeatherContext";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import "../styles/chooseMood.css";

const moods = [
  {
    id: "confidence",
    emoji: "💚",
    title: "I need confidence",
    subtitle: "For the days when you need to remember who you are.",
    weather: "clear",
    gradient: "emerald",
    message:
      "You do not have to become someone else to be enough. You already carry your own light, even on days when you forget it.",
    songs: ["No Way Back", "Fire", "Halazia"],
  },
  {
    id: "quiet",
    emoji: "🌙",
    title: "I need quiet",
    subtitle: "For slow nights, tired thoughts, and softer breathing.",
    weather: "clear",
    gradient: "moon",
    message:
      "Not every feeling needs to be explained tonight. Some nights only need water, music, a little rest, and no pressure to be okay instantly.",
    songs: ["Moonstruck", "Yellow", "See You Again"],
  },
  {
    id: "rain",
    emoji: "🌧️",
    title: "I need a rain scene",
    subtitle: "For when everything feels a little too much.",
    weather: "rain",
    gradient: "rain",
    message:
      "Even heavy days are still just scenes. They pass. They soften. And you don't have to carry the whole story at once.",
    songs: ["Moonlight", "I Wanna Be Yours", "All The Stars"],
  },
  {
    id: "pretty",
    emoji: "💖",
    title: "I need to feel pretty",
    subtitle: "For confidence, drama, attitude, and a tiny sparkle.",
    weather: "clear",
    gradient: "pink",
    message:
      "you are allowed to be soft, funny, dramatic, pretty, quiet, loud, and completely yourself — all at the same time.",
    songs: ["Oops!... I Did It Again", "Gimme More", "The Sweet Escape"],
  },
  {
    id: "comfort",
    emoji: "❄️",
    title: "I need comfort",
    subtitle: "For tired days, overthinking, and your favorite weather.",
    weather: "snow",
    gradient: "comfort",
    message:
      "Eat something, drink water, rest your brain, and let the snow take over for a little while. you deserve a softer night too.",
    songs: ["Yellow", "Float 2.0", "See You Again"],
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
        <p className="choose-mood-kicker">HOW DOES TODAY FEEL?</p>

        <h1>Choose your mood</h1>

        <p>
          Pick what you need right now. The music, weather, color, and message
          will change with it.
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
              className={
                activeMood.id === mood.id ? "mood-option active" : "mood-option"
              }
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

          <div className="mood-message-box">“{activeMood.message}”</div>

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
        </article>
      </section>
    </main>
  );
}