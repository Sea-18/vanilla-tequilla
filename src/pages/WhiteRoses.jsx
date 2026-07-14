import { useState } from "react";
import { Link } from "react-router-dom";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import "../styles/whiteRoses.css";

const roses = [
  {
    id: 1,
    title: "For the softness you keep",
    image: "/story-assets/white-rose/garden/rose-1.jpg",
    message:
      "This rose is for the part of you that still stays soft, even after days that were not gentle with you. That softness is not weakness. It is one of the most beautiful things about you. This is for when u keep smiling and talking even when u are tired. For when u keep being you even when the world is not kind. I hope this rose reminds you of that.",
  },
  {
    id: 2,
    title: "For the loud thoughts",
    image: "/story-assets/white-rose/garden/rose-2.jpg",
    message:
      "This one is for the nights when your mind gets too loud. You do not have to fix everything at once. One breath, one song, one sip of water, watch a movie with me hehehe — that is enough for now. Just relax okay? It's okay to not have it all figured out. You are doing enough.I'm here as always for you, whenever u need me. I hope this rose reminds you of that.",
  },
  {
    id: 3,
    title: "For your smile",
    image: "/story-assets/white-rose/garden/rose-3.jpg",
    message:
      "This rose is a tiny reminder for your smile. Not the forced one, not the polite one — the real one. The one that makes even the hardest of rock melts. I've never seen your smile but I just know that it's just the most beautiful thing in the world and do not say it's not, because u can lie but u can't hide the truth. So, keep smiling, keep giggling, keep sending hehehes and keep being you. Hope, this made u smile a little bit.",
  },
  {
    id: 4,
    title: "For the effort nobody sees",
    image: "/story-assets/white-rose/garden/rose-5.jpg",
    message:
      "This rose is for the version of you that keeps trying quietly. Even when nobody notices the effort, it still matters. It counts. It always counts.I see those efforts, and just know that I'm proud of you for those. Keep going and keep being you. U are gonna be okay. U are gonna get everything you want because u deserve them,U definitely do. I hope this rose reminds you of that.",
  },
  {
    id: 5,
    title: "For Miss.Sassy Pageant Queen",
    image: "/story-assets/white-rose/garden/rose-6.jpg",
    message:
      "This final rose is only for her — funny, sarcastic, soft-hearted, dramatic, chaotic in the cutest way, and still somehow unforgettable.Being you is so beautiful. Thank you for being you.I hope this little garden of roses reminds you of how much you are loved.",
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

  const songs = getSoftSongs();
  const openedCount = openedRoses.length;
  const allOpened = openedCount === roses.length;
  const progress = Math.round((openedCount / roses.length) * 100);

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
      <div className="rose-light rose-light-one" />
      <div className="rose-light rose-light-two" />

      <section className="white-roses-hero">
        <p className="white-roses-kicker">WHITE ROSE GARDEN</p>

        <h1>White roses for someone special</h1>

        <p>
          A quiet garden of soft reminders — for your smile, your tired nights,
          your dramatic thoughts, and the softness you still keep.
        </p>

        <div className="white-roses-actions">
          <button type="button" onClick={playRoseMusic}>
            ♪ Play soft rose music
          </button>

          <Link to="/birthday-preview">← Back to Birthday Preview</Link>
        </div>
      </section>

      <section className="rose-progress-card">
        <div className="rose-progress-top">
          <span>Roses opened</span>
          <strong>
            {openedCount} / {roses.length}
          </strong>
        </div>

        <div className="rose-progress-bar" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>

        <p>
          {allOpened
            ? "Every rose is open now. This little garden did what it was made for — it left you with something soft."
            : "Open each rose slowly. Every one has a small note kept inside."}
        </p>
      </section>

      <section className="rose-garden-grid" aria-label="White rose notes">
        {roses.map((rose) => {
          const opened = openedRoses.includes(rose.id);

          return (
            <button
              key={rose.id}
              className={opened ? "rose-card opened" : "rose-card"}
              type="button"
              onClick={() => openRose(rose)}
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(2,8,10,0.78)), url("${rose.image}")`,
              }}
            >
              <span className="rose-number">0{rose.id}</span>
              <span className="rose-icon">🤍</span>

              <div className="rose-card-copy">
                <h2>{rose.title}</h2>
                <p>{opened ? "Opened" : "Tap to open"}</p>
              </div>
            </button>
          );
        })}
      </section>

      {selectedRose && (
        <div
          className="rose-modal-backdrop"
          onClick={() => setSelectedRose(null)}
        >
          <article
            className="rose-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="rose-modal-close"
              type="button"
              onClick={() => setSelectedRose(null)}
              aria-label="Close rose note"
            >
              ×
            </button>

            <div
              className="rose-modal-image"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(2,8,10,0.72)), url("${selectedRose.image}")`,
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