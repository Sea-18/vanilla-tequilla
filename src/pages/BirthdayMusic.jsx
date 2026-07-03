import { useState } from "react";
import { Link } from "react-router-dom";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import "../styles/birthdayMusic.css";

const tracks = [
  {
    id: "no-way-back",
    title: "No Way Back",
    artist: "ENHYPEN",
    mood: "main character comeback",
    color: "emerald",
    icon: "🎧",
    label: "VT-001",
    note: "For the moments when she needs stage lights, confidence, and a reminder that soft people can still be powerful.",
    lines: [
      "no way back to sad little nights",
      "tonight, the lights choose her",
      "one step. one glow. one comeback.",
    ],
  },
  {
    id: "moonstruck",
    title: "Moonstruck",
    artist: "ENHYPEN",
    mood: "moonlit soft romance",
    color: "violet",
    icon: "🌙",
    label: "VT-002",
    note: "For slow nights, quiet feelings, and that dreamy kind of comfort that feels like moonlight.",
    lines: [
      "the moon stayed awake for her",
      "soft nights still shine",
      "some feelings sound better at midnight",
    ],
  },
  {
    id: "britney",
    title: "Britney Mode",
    artist: "Britney Spears",
    mood: "pop princess energy",
    color: "pink",
    icon: "⭐",
    label: "VT-003",
    note: "For dramatic entrances, confidence, attitude, and the kind of walk that deserves background music.",
    lines: [
      "she walks in like the chorus started",
      "icon behavior only",
      "main pop girl moment",
    ],
  },
  {
    id: "drama-ost",
    title: "Drama OST Night",
    artist: "K-drama / C-drama vibe",
    mood: "rainy almost-confession",
    color: "blue",
    icon: "☔",
    label: "VT-004",
    note: "For rainy window scenes, emotional subtitles, lanterns, and the moment before someone finally says what they feel.",
    lines: [
      "some feelings need subtitles",
      "cue the rain, cue the OST",
      "the umbrella was small. the feelings were not.",
    ],
  },
];

const topTenSongs = birthdayPlaylist;

const dramaScenes = [
  {
    id: "first-snow",
    icon: "❄️",
    type: "K-drama romance",
    title: "First Snow Promise",
    trope: "winter magic",
    source: "Inspired by iconic first-snow K-drama scenes",
    dialogues: [
      "If the first snow comes, I’ll think of you before I even notice the cold.",
      "Some people feel like winter, but somehow still keep you warm.",
      "You did not arrive loudly. You just became important quietly.",
      "I was fine before you, but the world became softer after you.",
      "The snow fell slowly, like it was giving us time to understand our hearts.",
      "You looked at the sky, and I looked at you. That was my first snow.",
      "Maybe promises are not spoken. Maybe they are remembered every winter.",
      "If I could save one scene forever, it would be you smiling under snow.",
    ],
    note: "For soft winter romance, slow walking scenes, warm coats, and that first-snow feeling.",
    tags: ["first snow", "soft romance", "winter OST"],
  },
  {
    id: "rain-confession",
    icon: "🌧️",
    type: "K-drama scene",
    title: "Rain Confession",
    trope: "almost too late",
    source: "Inspired by classic rainy K-drama confession scenes",
    dialogues: [
      "I brought an umbrella, but I think I stayed because of you.",
      "Why do you always appear when I’m trying not to miss you?",
      "The rain is loud, but my heart is louder.",
      "I kept walking slowly because I wanted you to catch up.",
      "You said it was just rain, but it felt like a scene written for us.",
      "I do not know when it started, but somewhere between waiting and worrying, it became you.",
      "If you leave now, I’ll pretend I’m fine. But I’ll probably remember this rain forever.",
      "The umbrella was small, but for a second, the world felt close enough.",
    ],
    note: "Soft rain, nervous eye contact, and that scene where nobody says enough but everyone understands.",
    tags: ["rain", "almost confession", "OST moment"],
  },
  {
    id: "ramen-comfort",
    icon: "🍜",
    type: "K-drama comfort",
    title: "Ramen After Midnight",
    trope: "healing + teasing",
    source: "Inspired by comfort food scenes in romcom K-dramas",
    dialogues: [
      "Eat first. You can overthink after the noodles.",
      "You say you’re fine, but your dinner record says otherwise.",
      "I’m not scolding you. I’m emotionally supervising your ramen.",
      "If you skip dinner again, I’m filing an official complaint with your heart.",
      "You don’t have to explain everything tonight. Just take one bite.",
      "The noodles are warm, the night is quiet, and you’re allowed to rest.",
      "Some problems cannot be solved at midnight, but they can be softened.",
      "I made extra because I knew you would say you’re not hungry and then eat mine.",
    ],
    note: "For her legendary never-eats-dinner era. This card is basically a warning disguised as love.",
    tags: ["food scene", "comfort", "inside joke"],
  },
  {
    id: "secret-crush",
    icon: "📚",
    type: "C-drama romance",
    title: "Study Hall Secret Crush",
    trope: "Hidden Love energy",
    source: "Inspired by soft school/college C-drama crush scenes",
    dialogues: [
      "I was not waiting for you. I was just near the door for academic reasons.",
      "You smiled once and ruined my entire study plan.",
      "Some people become your favorite chapter without trying.",
      "I opened the book, but somehow all the lines started looking like your name.",
      "I was going to ignore you today, but then you existed again.",
      "You asked for notes. I gave them. My heart gave extra information.",
      "If liking you was a subject, I would still pretend I did not study.",
      "I hope you never find out how many ordinary moments became special because of you.",
    ],
    note: "Cute secret-crush energy. Very soft, very dramatic, very ‘I am not blushing’ coded.",
    tags: ["secret crush", "college romance", "soft comedy"],
  },
  {
    id: "lantern-bridge",
    icon: "🏮",
    type: "C-drama moment",
    title: "Lantern Bridge",
    trope: "moonlit wish",
    source: "Inspired by historical/fantasy C-drama lantern scenes",
    dialogues: [
      "If the lantern finds the sky, maybe my wish can find you.",
      "Under all these lights, I still looked for only one person.",
      "The moon heard it first. I missed you.",
      "I made a wish, but I think my eyes already gave it away.",
      "If we meet again in another lifetime, please be late the same way. I’ll wait.",
      "The lanterns rose, and for a moment, even silence felt like a confession.",
      "Some wishes are too shy to be spoken, so they become light instead.",
      "If the night remembers us, let it remember this version: soft, quiet, and almost brave.",
    ],
    note: "Ancient romance energy: lanterns, soft music, night breeze, and one wish nobody says out loud.",
    tags: ["lanterns", "moon bridge", "ancient romance"],
  },
  {
    id: "fantasy-devotion",
    icon: "🌌",
    type: "C-drama fantasy",
    title: "Moon Realm Soft Spot",
    trope: "fantasy devotion",
    source: "Inspired by fantasy romance C-drama energy",
    dialogues: [
      "I could command the stars, but I still waited for your answer.",
      "The world called me cold. You called me home.",
      "Even immortals would pause for a smile like yours.",
      "I crossed realms and still found the quietest place beside you.",
      "If fate writes against us, I’ll learn how to rewrite the sky.",
      "You were not my weakness. You were the first thing I wanted to protect.",
      "The moon has seen kingdoms fall, but it still looked softer when you smiled.",
      "I had eternity, but somehow I started counting moments after meeting you.",
    ],
    note: "For dramatic fantasy romance, powerful characters, soft devotion, and magical night skies.",
    tags: ["fantasy", "devotion", "moon realm"],
  },
  {
    id: "bike-scene",
    icon: "🏍️",
    type: "drama special",
    title: "Bike Ride Scene",
    trope: "freedom shot",
    source: "Personal scene because she likes bikes",
    dialogues: [
      "Hold tight. Tonight, we outrun the sad thoughts.",
      "No destination. Just wind, music, and not thinking for once.",
      "This is not a ride. This is a main-character escape sequence.",
      "If the road is empty, we’ll fill it with loud songs and stupid jokes.",
      "For once, don’t worry about where we’re going. Just enjoy the scene.",
    ],
    note: "Because she likes bikes, she obviously deserves a cinematic night ride scene.",
    tags: ["bike ride", "freedom", "night escape"],
  },
  {
    id: "office-chaos",
    icon: "💼",
    type: "romcom chaos",
    title: "Office Eye Contact",
    trope: "TCS but dramatic",
    source: "Inspired by office romance K-drama/C-drama chaos",
    dialogues: [
      "This is not romance. This is poor time management with eye contact.",
      "The meeting was about work. The tension was not.",
      "Tata Consultancy Cervices has opened a new department: emotional damage.",
      "I came here to submit files, not feelings.",
      "Why does the printer know more about our chemistry than we do?",
      "He said ‘please check the attachment’ and somehow she checked her heartbeat.",
      "The deadline was urgent, but so was pretending not to care.",
      "Corporate romance is just two people making eye contact near bad coffee.",
    ],
    note: "Tata Consultancy Cervices energy. Very serious. Very corporate. Very unserious.",
    tags: ["office romcom", "inside joke", "chaos"],
  },
  {
    id: "magic-stairs",
    icon: "⚡",
    type: "Harry Potter mood",
    title: "Moving Staircase Mood",
    trope: "soft magic",
    source: "Inspired by magical-school comfort and Harry Potter vibes",
    dialogues: [
      "Even the stairs changed direction just to lead her somewhere better.",
      "Some magic does not need a wand. Sometimes it is just someone staying.",
      "She rewatched the story five times because some worlds feel like home.",
      "The castle was huge, but comfort still found her in a small quiet corner.",
      "Maybe the real spell was surviving hard days and still staying soft.",
      "If letters could fly by owl, this whole website would arrive with wax seals.",
      "She did not need a prophecy. She just needed one peaceful night.",
      "The stars above the castle looked like they knew she would be okay.",
    ],
    note: "A tiny magical corner for the girl who rewatched Harry Potter five times.",
    tags: ["magic", "comfort world", "Hogwarts mood"],
  },
];

const personalTags = [
  "emerald green",
  "white roses",
  "jaguars",
  "tigers",
  "bikes",
  "Harry Potter",
  "K-drama",
  "C-drama",
];

export default function BirthdayMusic() {
  const { playSong } = useMusicPlayer();

  const [selectedTrack, setSelectedTrack] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [randomLoungeSong, setRandomLoungeSong] = useState(null);
  const [isShufflingSong, setIsShufflingSong] = useState(false);
  const [selectedScene, setSelectedScene] = useState(dramaScenes[0]);
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const currentDialogue = selectedScene.dialogues[dialogueIndex];

  function chooseTrack(track) {
    setSelectedTrack(track);
    setIsPlaying(true);
  }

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
    <main className={`birthday-music-page music-theme-${selectedTrack.color}`}>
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

      <section className="music-hero-premium">
        <div className="music-hero-copy">
          <p className="music-eyebrow">VANILLA TEQUILA RADIO</p>

          <h1>
            K-pop after midnight.
            <span>Drama scenes included.</span>
          </h1>

          <p className="music-hero-description">
            A private emerald-glow lounge for ENHYPEN nights, Britney confidence,
            rainy K-drama scenes, lantern-lit C-drama moments, and tiny personal
            jokes hidden between the lights.
          </p>

          <div className="music-tag-row">
            {personalTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>

        <aside className="music-mini-poster">
          <div className="poster-topline">
            <span>{selectedTrack.label}</span>
            <span>{selectedTrack.mood}</span>
          </div>

          <div className={`poster-orb ${isPlaying ? "poster-orb-live" : ""}`}>
            {selectedTrack.icon}
          </div>

          <h2>{selectedTrack.title}</h2>
          <p>{selectedTrack.artist}</p>
        </aside>
      </section>

      <section className="premium-player">
        <div className="player-disc-zone">
          <div className={`premium-disc ${isPlaying ? "spinning" : ""}`}>
            <div className="premium-disc-ring"></div>
            <div className="premium-disc-core">{selectedTrack.icon}</div>
          </div>

          <div className="lightstick-glow"></div>
          <div className="stage-beam beam-one"></div>
          <div className="stage-beam beam-two"></div>
        </div>

        <div className="player-info-zone">
          <span className="now-label">now selected</span>
          <h2>{selectedTrack.title}</h2>
          <h3>{selectedTrack.artist}</h3>
          <p>{selectedTrack.note}</p>

          <div className="music-controls">
            <button onClick={() => setIsPlaying((prev) => !prev)}>
              {isPlaying ? "⏸ Pause visual" : "▶ Play visual"}
            </button>

            <button onClick={() => chooseTrack(tracks[0])}>💚 Reset</button>
          </div>

          <div className="lyric-strip">
            {selectedTrack.lines.map((line, index) => (
              <span key={line} style={{ "--delay": `${index * 0.35}s` }}>
                {line}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="track-shelf">
        {tracks.map((track) => (
          <button
            key={track.id}
            className={`premium-track-card ${
              selectedTrack.id === track.id ? "active" : ""
            }`}
            onClick={() => chooseTrack(track)}
          >
            <div className="track-card-top">
              <span>{track.label}</span>
              <span>{track.icon}</span>
            </div>

            <div className="track-card-art">
              <div></div>
            </div>

            <h2>{track.title}</h2>
            <p>{track.artist}</p>
            <small>{track.mood}</small>
          </button>
        ))}
      </section>

      <section className="top-ten-playlist-section">
        <div className="section-heading premium-heading">
          <span>🎼</span>
          <div>
            <h2>Her 21-Song Midnight Playlist</h2>
            <p>
              Her favorite-song universe — K-pop, Britney, soft romance,
              throwbacks, and late-night main-character energy.
            </p>
          </div>
        </div>

        <div className="midnight-shuffle-box">
          <div className="shuffle-orb-area">
            <div
              className={isShufflingSong ? "shuffle-orb shuffling" : "shuffle-orb"}
            >
              <span>♪</span>
            </div>

            <div className="shuffle-scanline"></div>
          </div>

          <div className="shuffle-copy">
            <p>midnight shuffle</p>
            <h2>Let the lounge pick a song.</h2>
            <span>
              Tap once and one song from her 21-song playlist will be chosen
              randomly. Later, when the audio files are added, the chosen song
              will start playing.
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
                <small>now playing mood</small>
                <h3>{randomLoungeSong.title}</h3>
                <p>{randomLoungeSong.artist}</p>
                <span>{randomLoungeSong.mood}</span>
              </>
            ) : (
              <>
                <small>waiting</small>
                <h3>Nothing chosen yet</h3>
                <p>Click the shuffle button to reveal her random song.</p>
                <span>21 songs ready</span>
              </>
            )}
          </div>
        </div>

        <div className="top-ten-playlist">
          {topTenSongs.map((song, index) => (
            <article className="top-song-card" key={`${song.title}-${index}`}>
              <span className="song-rank">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3>{song.title}</h3>
                <p>{song.artist}</p>
              </div>

              <small>{song.mood}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="drama-deck-section">
        <div className="section-heading premium-heading">
          <span>🎬</span>
          <div>
            <h2>K-drama / C-drama Scene Deck</h2>
            <p>
              Pick a scene. The lounge becomes a tiny episode: rain, lanterns,
              ramen, bikes, office chaos, and a little magic.
            </p>
          </div>
        </div>

        <div className="premium-drama-layout">
          <article className="premium-drama-stage">
            <div className="drama-card-glow"></div>

            <div className="drama-meta-row">
              <span>{selectedScene.type}</span>
              <span>{selectedScene.trope}</span>
            </div>

            <div className="drama-title-row">
              <div className="drama-big-icon">{selectedScene.icon}</div>

              <div>
                <h2>{selectedScene.title}</h2>
                <p className="drama-source">{selectedScene.source}</p>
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

            <div className="drama-tag-row">
              {selectedScene.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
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
                  <p>{scene.type}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="music-next-note">
        <h2>Audio files later</h2>
        <p>
          When it is time, add the real songs inside <b>public/music</b>. Then
          we’ll turn this from a visual lounge into a real music player with
          progress bar and playback.
        </p>
      </section>
    </main>
  );
}