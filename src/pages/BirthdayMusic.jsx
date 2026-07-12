import { useState } from "react";
import { Link } from "react-router-dom";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import "../styles/birthdayMusic.css";

const topTenSongs = birthdayPlaylist;

const dramaScenes = [
  {
    id: "first-snow",
    icon: "❄️",
    title: "Snoowwww RAHHHHHH",
    dialogues: [
      "If the first snow comes, I’ll think of you before I even notice the cold.",
      "Some people feel like winter, but somehow still keep you warm.",
      "You did not arrive loudly. You just became important quietly.",
      "I was fine before you, but the world became softer after you.",
      "Maybe promises are not spoken. Maybe they are remembered every winter.",
    ],
    note: "Ik how u much like snow, so don't mind me adding this for ya hehehehe"
  },
  {
    id: "rain-confession",
    icon: "🌧️",
    title: "Cham cham cham baarish",
    dialogues: [
      "I brought an umbrella, but I think I stayed because of you.",
      "Why do you always appear when I’m trying not to miss you?",
      "The rain is loud, but my heart is louder.",
      "I kept walking slowly because I wanted you to catch up.",
      "I do not know when it started, but somewhere between waiting and worrying, it became you.",
      "If you leave now, I’ll pretend I’m fine. But I’ll probably remember this rain forever.",
      "The umbrella was small, but for a second, the world felt close enough.",
    ],
    note: "Everytime I think of rain, I either remember cham cham from baaghi or cup of tea hehehe",
  },
  {
    id: "ramen-comfort",
    icon: "🍜",
    title: "Spicccyy Ramen",
    dialogues: [
      "Eat first. You can overthink after the noodles.",
      "You say you’re fine, but your dinner record says otherwise.",
      "If you skip dinner again, I’m filing an official complaint with your heart.",
      "The noodles are warm, the night is quiet, and you’re allowed to rest.",
    ],
    note: "I mean who doesn't like a spicy bowl of ramen, sucks to be someone who doesn't like it hehehehe",
  },
  {
    id: "secret-crush",
    icon: "📚",
    title: "Padhaiiiii hell no ",
    dialogues: [
      "I was not waiting for you. I was just near the door for academic reasons.",
      "You smiled once and ruined my entire study plan.",
      "Some people become your favorite chapter without trying.",
      "I opened the book, but somehow all the lines started looking like your name.",
      "I was going to ignore you today, but then you existed again.",
      "If liking you was a subject, I would still pretend I did not study.",
    ],
    note: "ahem ahem ahem atp I'm just flexing my skills hehehehe",
  },
  {
    id: "lantern-bridge",
    icon: "🏮",
    title: "something related to C-drama",
    dialogues: [
      "If the lantern finds the sky, maybe my wish can find you.",
      "Under all these lights, I still looked for only one person.",
      "If we meet again in another lifetime, please be late the same way. I’ll wait.",
      "Some wishes are too shy to be spoken, so they become light instead.",
      "If the night remembers us, let it remember this version: soft, quiet, and almost brave.",
    ],
    note: "Sorry I don't know much about C-drama, but I know you do, so I added this for ya hehehehe",
  },
  {
    id: "fantasy-devotion",
    icon: "🌌",
    title: "something related to astronomy rizz hehehe",
    dialogues: [
      "I could command the stars, but I still waited for your answer.",
      "Even immortals would pause for a smile like yours.",
      "I crossed realms and still found the quietest place beside you.",
      "If fate writes against us, I’ll learn how to rewrite the sky.",
      "You were not my weakness. You were the first thing I wanted to protect.",
      "The moon has seen kingdoms fall, but it still looked softer when you smiled.",
      "I had eternity, but somehow I started counting moments after meeting you.",
    ],
    note: "Man, Astronomy rizz always works, I Bet it will work even on alines hehehehe",
  },
  {
    id: "office-chaos",
    icon: "💼",
    title: "idk what to name this",
    dialogues: [
      "Tata Consultancy Cervices has opened a new department: emotional damage.",
      "I came here to submit this website and wish you happy birthdays, not feelings.",
      "He said ‘please check the attachment’ and somehow she checked her heartbeat.",
    ],
    note: "someting something, i really liked the last one ngl hehehehe",
  },
  {
    id: "magic-letter",
    icon: "💌",
    title: "Letters That Find You",
    dialogues: [
      "Some letters do not need an address. They just know where the heart is.",
      "If comfort could be folded into paper, this would be one of those letters.",
      "Maybe the real spell was surviving hard days and still staying soft.",
      "If letters could fly, this whole website would arrive with wax seals.",
    ],
    note: "A little peek before the final letter, I mean I know you are going to like it hehehehe",
  },
];

export default function BirthdayMusic() {
  const { playSong } = useMusicPlayer();

  const [randomLoungeSong, setRandomLoungeSong] = useState(null);
  const [isShufflingSong, setIsShufflingSong] = useState(false);
  const [selectedScene, setSelectedScene] = useState(dramaScenes[0]);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const currentDialogue = selectedScene.dialogues[dialogueIndex];

  function pickRandomLoungeSong() {
    setIsShufflingSong(true);

    setTimeout(() => {
      const selectedSong =
        topTenSongs[Math.floor(Math.random() * topTenSongs.length)];

      setRandomLoungeSong(selectedSong);
      setIsShufflingSong(false);

      playSong(selectedSong, topTenSongs);
    }, 650);
  }

  function playPlaylistSong(song) {
    playSong(song, topTenSongs);
  }

  function chooseScene(scene) {
    setSelectedScene(scene);
    setDialogueIndex(0);
  }

  function nextDialogue() {
    setDialogueIndex((prev) =>
      prev === selectedScene.dialogues.length - 1 ? 0 : prev + 1
    );
  }

  function previousDialogue() {
    setDialogueIndex((prev) =>
      prev === 0 ? selectedScene.dialogues.length - 1 : prev - 1
    );
  }

  return (
    <main className="birthday-music-page music-theme-emerald">
      <div className="music-ambient music-ambient-one"></div>
      <div className="music-ambient music-ambient-two"></div>

      <header className="music-topbar">
        <Link to="/birthday-preview" className="music-back-link">
          ← Birthday Preview
        </Link>

        <div className="music-top-status">
          <span></span>
          private lounge
        </div>
      </header>

      <section className="music-hero-premium music-hero-clean">
        <div className="music-hero-copy">
          <p className="music-eyebrow">VANILLA TEQUILA RADIO</p>

          <h1>
            Music for your little universe.
            <span>One song, one mood, one tiny scene.</span>
          </h1>

          <p className="music-hero-description">
            A private music corner for the songs that make you feel confident,
            soft, dramatic, comforted, or a little more like yourself again.
          </p>
        </div>
      </section>

      <section className="top-ten-playlist-section">
        <div className="section-heading premium-heading">
          <span>🎼</span>
          <div>
            <h2>Your midnight playlist</h2>
            <p>
              A small song universe for late nights, comfort, confidence, and
              soft little scenes.
            </p>
          </div>
        </div>

        <div className="midnight-shuffle-box">
          <div className="shuffle-orb-area">
            <div
              className={
                isShufflingSong ? "shuffle-orb shuffling" : "shuffle-orb"
              }
            >
              <span>♪</span>
            </div>

            <div className="shuffle-scanline"></div>
          </div>

          <div className="shuffle-copy">
            <p>midnight shuffle</p>
            <h2>Let the lounge pick a song.</h2>
            <span>
              Tap once and the lounge will pick one song from her playlist for
              right now.
            </span>

            <button
              className="midnight-shuffle-btn"
              onClick={pickRandomLoungeSong}
            >
              ✨ Pick a random song
            </button>
          </div>

          <div className="shuffle-result-card">
            {randomLoungeSong ? (
              <>
                <small>now playing</small>
                <h3>{randomLoungeSong.title}</h3>
                <p>{randomLoungeSong.artist}</p>
                <span>picked for this moment</span>
              </>
            ) : (
              <>
                <small>waiting</small>
                <h3>Nothing chosen yet</h3>
                <p>Click shuffle and let the lounge pick something for you.</p>
                <span>playlist ready</span>
              </>
            )}
          </div>
        </div>

        <div className="top-ten-playlist">
          {topTenSongs.map((song, index) => (
            <button
              className="top-song-card"
              key={`${song.title}-${index}`}
              onClick={() => playPlaylistSong(song)}
            >
              <span className="song-rank">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>

              <small>♪</small>
            </button>
          ))}
        </div>
      </section>

      <section className="drama-deck-section">
        <div className="section-heading premium-heading">
          <span>🎬</span>
          <div>
            <h2>Little scene deck</h2>
            <p>
              Pick a scene and open a tiny dialogue moment. Each scene has a few dialogues, and you can flip through them to read the whole moment.
            </p>
          </div>
        </div>

        <div className="premium-drama-layout">
          <article className="premium-drama-stage">
            <div className="drama-card-glow"></div>

            <div className="drama-meta-row">
              <span>tiny scene</span>
              <span>for you</span>
            </div>

            <div className="drama-title-row">
              <div className="drama-big-icon">{selectedScene.icon}</div>

              <div>
                <h2>{selectedScene.title}</h2>
                <p className="drama-source">
                  A small scene written for this birthday corner.
                </p>
              </div>
            </div>

            <div className="dialogue-paper-wrap">
              <button className="dialogue-nav-btn" onClick={previousDialogue}>
                ‹
              </button>

              <div
                className="dialogue-paper"
                key={`${selectedScene.id}-${dialogueIndex}`}
              >
                <div className="paper-label">
                  <span>dialogue {dialogueIndex + 1}</span>
                  <span>{selectedScene.dialogues.length}</span>
                </div>

                <p>{currentDialogue}</p>

                <div className="paper-fold"></div>
              </div>

              <button className="dialogue-nav-btn" onClick={nextDialogue}>
                ›
              </button>
            </div>

            <div className="dialogue-dots">
              {selectedScene.dialogues.map((_, index) => (
                <button
                  key={index}
                  className={dialogueIndex === index ? "active" : ""}
                  onClick={() => setDialogueIndex(index)}
                  aria-label={`Go to dialogue ${index + 1}`}
                />
              ))}
            </div>

            <p className="drama-note-text">{selectedScene.note}</p>
          </article>

          <div className="premium-scene-list">
            {dramaScenes.map((scene) => (
              <button
                key={scene.id}
                className={`premium-scene-button ${
                  selectedScene.id === scene.id ? "active" : ""
                }`}
                onClick={() => chooseScene(scene)}
              >
                <span>{scene.icon}</span>

                <div>
                  <h3>{scene.title}</h3>
                  <p>Open this scene</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}