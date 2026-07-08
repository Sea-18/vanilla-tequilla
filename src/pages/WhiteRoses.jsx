import { useState } from "react";
import { Link } from "react-router-dom";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import "../styles/whiteRoses.css";

const roses = [
  {
    id: 1,
    title: "For the soft-hearted girl",
    image: "/story-assets/white-rose/rose-1.jpg",
    message:
      "This rose is for the part of her that stays soft even when life gets heavy. That softness is not weakness. It is one of the prettiest things about her.",
  },
  {
    id: 2,
    title: "For the overthinking nights",
    image: "/story-assets/white-rose/rose-2.jpg",
    message:
      "This one is for the nights when her mind gets loud. She does not have to solve everything at once. One breath, one song, one tiny moment of peace is enough.",
  },
  {
    id: 3,
    title: "For her smile",
    image: "/story-assets/white-rose/rose-3.jpg",
    message:
      "This rose is a tiny reminder that her smile matters. Even on days when she forgets it, the world looks softer when she smiles.",
  },
  {
    id: 4,
    title: "For the dramatic K-drama moments",
    image: "/story-assets/white-rose/rose-4.jpg",
    message:
      "Some days deserve a background song, a slow camera pan, and a dramatic window stare. This rose is for all her main-character scenes.",
  },
  {
    id: 5,
    title: "For the girl who keeps trying",
    image: "/story-assets/white-rose/rose-5.jpg",
    message:
      "This rose is for the version of her that keeps going quietly. Even when nobody sees the effort, it still counts. It always counts.",
  },
  {
    id: 6,
    title: "For Vanilla Tequila",
    image: "/story-assets/white-rose/rose-6.jpg",
    message:
      "This final rose is only for her. Funny, sarcastic, soft, chaotic, dramatic, and still somehow adorable. Vanilla Tequila energy forever.",
  },
];

const softSongs = ["Yellow", "See You Again", "Float 2.0"];

function getSoftSongs() {
  return softSongs
    .map((title) => birthdayPlaylist.find((song) => song.title === title))
    .filter(Boolean);
}

export default function WhiteRoses() {
  const [selectedRose, setSelectedRose] = useState(null);
  const [openedRoses, setOpenedRoses] = useState([]);
  const { playSong } = useMusicPlayer();

  const allUnlocked = openedRoses.length === roses.length;
  const songs = getSoftSongs();

  function openRose(rose) {
    setSelectedRose(rose);

    setOpenedRoses((current) => {
      if (current.includes(rose.id)) return current;
      return [...current, rose.id];
    });
  }

  function playRoseMusic() {
    if (songs.length > 0) {
      playSong(songs[0], songs);
    }
  }

  return (
    <main className="white-roses-page">
      <section className="white-roses-hero">
        <p className="white-roses-kicker">WHITE ROSE GARDEN</p>

        <h1>White Roses for Her</h1>

        <p>
          A tiny garden of soft messages, calm music, and little reminders made
          for the girl who deserves gentle things too.
        </p>

        <div className="white-roses-actions">
          <button onClick={playRoseMusic}>♪ Play soft rose music</button>
          <Link to="/birthday-preview">← Back to Birthday Preview</Link>
        </div>
      </section>

      <section className="rose-progress-card">
        <div>
          <span>Roses opened</span>
          <strong>
            {openedRoses.length} / {roses.length}
          </strong>
        </div>

        <div className="rose-progress-bar">
          <span style={{ width: `${(openedRoses.length / roses.length) * 100}%` }} />
        </div>

        {allUnlocked && (
          <p>
            Secret unlocked: she collected every rose. One final surprise can be
            added here later.
          </p>
        )}
      </section>

      <section className="rose-garden-grid">
        {roses.map((rose) => {
          const opened = openedRoses.includes(rose.id);

          return (
            <button
              key={rose.id}
              className={opened ? "rose-card opened" : "rose-card"}
              onClick={() => openRose(rose)}
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.08), rgba(2,8,10,0.78)), url("${rose.image}")`,
              }}
            >
              <span className="rose-number">0{rose.id}</span>
              <span className="rose-icon">🤍</span>
              <h2>{rose.title}</h2>
              <p>{opened ? "Opened" : "Tap to open"}</p>
            </button>
          );
        })}
      </section>

      <section className="personal-placeholder-note">
        <h2>Personalisation space</h2>
        <p>
          Later, we can replace these placeholders with real white rose images,
          Pinterest-style edits, screenshots, small clips, or personal memories.
          This is the part that will make the website feel handmade, not generic.
        </p>
      </section>

      {selectedRose && (
        <div className="rose-modal-backdrop" onClick={() => setSelectedRose(null)}>
          <article className="rose-modal" onClick={(event) => event.stopPropagation()}>
            <button className="rose-modal-close" onClick={() => setSelectedRose(null)}>
              ×
            </button>

            <div
              className="rose-modal-image"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.08), rgba(2,8,10,0.76)), url("${selectedRose.image}")`,
              }}
            >
              <span>🤍</span>
            </div>

            <p className="rose-modal-kicker">ROSE 0{selectedRose.id}</p>
            <h2>{selectedRose.title}</h2>
            <p className="rose-modal-message">“{selectedRose.message}”</p>
          </article>
        </div>
      )}
    </main>
  );
}