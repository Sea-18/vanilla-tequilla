import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PhotocardStoryModal from "../components/PhotocardStoryModal";
import "../styles/birthdayPhotocards.css";
import "../styles/photocardAlbumExperience.css";

const photocards = [
  {
    id: "Birthdayyy-girl",
    title: "Birthdayyy Girl",
    type: "Profile Card",
    frontText: "Vanilla Tequila",
    backTitle: "Favorite Color",
    backText: "Hope u smile a lot today like a lot, and hoping that 19 treats u better than 18.",
    tag: "emerald",
    rarity: "signature",
    storyTheme: "emerald",
    coverImage: "/story-assets/emerald/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "profile card",
        title: "Emerald Girl",
        text: "This card starts the album with your fav  color — emerald green.",
      },
      {
        type: "gallery",
        kicker: "placeholder visuals",
        title: "Emerald glow board",
        text: "Hmmm some absolutely fantastic looking pics.",
        frames
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Day",
        text: "Hope u smile a lot today like a lot, and hoping that 19 treats u better than 18.",
      },
    ],
  },
  {
    id: "no-way-back",
    title: "No Way Back",
    type: "Song Card",
    backTitle: "Favorite Song",
    backText:
      "Had to add this song, cuz u just love it that much.",
    tag: "k-pop",
    rarity: "rare",
    storyTheme: "emerald",
    coverImage: "/story-assets/enhypen/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "song card",
        title: "No Way Back",
        text: "Hmmm your favourite song and group- ENHYPEN.",
      },
      {
        type: "video",
        kicker: "enhypen clip 01",
        title: "Performance Clip ",
        text: "Enjoyyyy.",
        assetLabel: "ENHYPEN clip 01 goes here",
      },
      {
        type: "video",
        kicker: "enhypen clip 02",
        title: "Performance Clip",
        text: "Enjoooyy 2x",
        assetLabel: "ENHYPEN clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "enhypen gallery",
        title: "ENHYPEN Picture Wall",
        text: "",
        frames: ["ENHYPEN pic 01", "ENHYPEN pic 02", "ENHYPEN pic 03"],
      },
      {
        type: "audio",
        kicker: "audio placeholder",
        title: "No Way Back ",
        text: "Hereee iss the song, ain't no way. I'm gonna miss the song",
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Song",
        text: "It truly is a banger song. I Don't listen to K-pop songs but damn U made me lol.",
      },
    ],
  },
  {
    id: "britney-card",
    title: "Britney Mode",
    type: "Artist Card",
    backTitle: "Favorite Artist",
    backText:
      "Hmm guess what? Britney spears is one of my fav artist as well hehehe.",
    tag: "britney",
    rarity: "glow",
    storyTheme: "pink",
    coverImage: "/story-assets/britney/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "artist card",
        title: "Britney Mode",
        text: "Oooppss. I did it again...",
      },
      {
        type: "video",
        kicker: "britney clip 01",
        title: "Performance Clip ",
        text: "I wanna go..",
        assetLabel: "Britney clip 01 goes here",
      },
      {
        type: "video",
        kicker: "britney clip 02",
        title: "Performance Clip",
        text: "Britney mata ki jai 🥀🥀",
        assetLabel: "Britney clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "britney gallery",
        title: "Britney Picture Wall",
        text: "😁😁",
        frames: ["Britney pic 01", "Britney pic 02", "Britney pic 03"],
      },
      {
        type: "audio",
        kicker: "audio placeholder",
        title: "Britney Song Slot",
        text: "My fav britney song ngl",
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Artist",
        text: "Hmm guess what? Britney spears is one of my fav artist as well hehehe.",
      },
    ],
  },
  {
    id: "katseye-card",
    
    title: "KATSEYE",
    type: "K-pop Group Card",
    backTitle: "KATSEYE Mode",
    backText:
      "hmmm your fav group.. I love there fashion sense ngl. ",
    tag: "katseye",
    rarity: "glow",
    storyTheme: "emerald",
    coverImage: "/story-assets/katseye/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "k-pop group card",
        title: "KATSEYE",
        text: "Fortunatley, I've heard of this K-pop Group before😭😭",
      },
      {
        type: "video",
        kicker: "katseye clip 01",
        title: "Performance Clip",
        text: "enjoooyyy.",
        assetLabel: "KATSEYE clip 01 goes here",
      },
      {
        type: "video",
        kicker: "katseye clip 02",
        title: "Performance Clip",
        text: "Idk many katseye references so i can't add any text here 💔😭",
        assetLabel: "KATSEYE clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "katseye gallery",
        title: "KATSEYE Picture Wall",
        text: "Well Well Well",
        frames: ["KATSEYE pic 01", "KATSEYE pic 02", "KATSEYE pic 03"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "KATSEYE Mode",
        text: "hmmm your fav group.. I love there fashion sense ngl.",
      },
    ],
  },
  {
    id: "white-rose",
    
    title: "White Rose",
    type: "Flower Card",
    backTitle: "Favorite Flower",
    backText: "White roses — gentle, elegant, and dramatic in the prettiest way.",
    tag: "white rose",
    rarity: "soft",
    storyTheme: "emerald",
    coverImage: "/story-assets/white-rose/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "flower card",
        title: "White Rose",
        text: "yourrr favorite flower: white roses.",
      },
      {
        type: "gallery",
        kicker: "image placeholders",
        title: "White Rose Garden",
        text: "It's really a shame that I can't give u one of these in person 💔💔",
        frames: ["white rose 01", "white rose 02", "garden"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Flower",
        text: "White roses — gentle, elegant, and dramatic in the prettiest way.",
      },
    ],
  },
  {
    id: "harry-potter",
    title: "Magic Rewatcher",
    type: "Series Card",
    backTitle: "Harry Potter Girl",
    backText:
      "It's crazy that u have watched harry pottaaa five times, I haven't watched it once😭😭😭.",
    tag: "magic",
    rarity: "legendary",
    storyTheme: "violet",
    coverImage: "/story-assets/harry-potter/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "magic card",
        title: "Magic Rewatcher",
        text: "A small corner for the diva who rewatched Harry Pottttaaaaaaaaa five times.",
      },
      {
        type: "video",
        kicker: "harry potter clip 01",
        title: "Magic Clip",
        text: "Wingardium leviosa (I literally dk what this means😁).",
        assetLabel: "Harry Potter clip 01 goes here",
      },
      {
        type: "video",
        kicker: "harry potter clip 02",
        title: "Magic Clip",
        text: "Nitwit! Blubber! Oddment! Tweak! (don't ask how ik this lol😂)",
        assetLabel: "Harry Potter clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "magic placeholders",
        title: "Comfort World",
        text: "hmmm well some pics, what else?",
        frames: ["spell", "castle", "stars"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Harry Potter Girl",
        text: "It's crazy that u have watched harry pottaaa five times, I haven't watched it once😭😭😭.",
      },
    ],
  },
{
  id: "top-ten-songs",

  title: "Top 10 Songs",
  type: "Playlist Card",
  frontText: "Her Playlist",
  backTitle: "Random Song Picker",
  backText:
    "A tiny playlist roulette that picks one song from your top 10.",
  tag: "playlist",
  rarity: "glow",
  storyTheme: "emerald",
  coverImage: "/story-assets/playlist/cover.jpg",
  unlocked: true,
  story: [
    {
      type: "intro",
      kicker: "playlist card",
      title: "Her Top 10 Songs",
      text: "This card holds your top 10 songs. Tap through and let fate pick one.",
    },
    {
      type: "randomizer",
      kicker: "playlist roulette",
      title: "Pick Your Song",
      text: "Press the button and one song from your top 10 will be chosen randomly.",
      songs: [
        {
          title: "No Way Back",
          artist: "ENHYPEN",
          mood: "comeback energy",
          audioSrc: "/music/no-way-back.mp3",
        },
        {
          title: "Moonstruck",
          artist: "ENHYPEN",
          mood: "moonlight soft",
          audioSrc: "/music/moonstruck.mp3",
        },
        {
          title: "Stereo Love",
          artist: "Edward Maya & Vika Jigulina",
          mood: "nostalgic dance",
          audioSrc: "/music/stereo-love.mp3",
        },
        {
          title: "Chaconne",
          artist: "ENHYPEN",
          mood: "dark elegant",
          audioSrc: "/music/chaconne.mp3",
        },
        {
          title: "All The Stars",
          artist: "Kendrick Lamar & SZA",
          mood: "cinematic sky",
          audioSrc: "/music/all-the-stars.mp3",
        },
        {
          title: "Lose My Mind",
          artist: "Don Toliver & Doja Cat",
          mood: "late-night pop",
          audioSrc: "/music/lose-my-mind.mp3",
        },
        {
          title: "Blind",
          artist: "ATEEZ",
          mood: "dramatic stage",
          audioSrc: "/music/blind.mp3",
        },
        {
          title: "Halazia",
          artist: "ATEEZ",
          mood: "epic performance",
          audioSrc: "/music/halazia.mp3",
        },
        {
          title: "Bad Girls Like You",
          artist: "Tobii",
          mood: "cool girl energy",
          audioSrc: "/music/bad-girls-like-you.mp3",
        },
        {
          title: "Fire",
          artist: "SEVENTEEN",
          mood: "full concert mode",
          audioSrc: "/music/fire.mp3",
        },
      ],
    },
    {
      type: "note",
      kicker: "final note",
      title: "Your Playlist",
      text: "GOODDDDD, these songs are so peak btw, especially STEREO LOVE. Man that is truly a vibe of all time🤩😁.",
    },
  ],
},
  {
    id: "final-letter",
    emoji: "💌",
    title: "Sealed Letter",
    type: "Birthday Card",
    frontText: "Locked Until Birthday",
    backTitle: "16 Aug 2026",
    backText:
      "This card opens only when the birthday letter is ready. The seal is still sleeping.",
    tag: "birthday",
    rarity: "secret",
    storyTheme: "violet",
    coverImage: "/story-assets/final-letter/cover.jpg",
    unlocked: false,
    story: [
      {
        type: "intro",
        kicker: "birthday card",
        title: "Sealed Letter",
        text: "The final birthday letter is still locked behind the emerald seal.",
      },
      {
        type: "note",
        kicker: "locked until birthday",
        title: "16 Aug 2026",
        text: "This card opens only when the birthday letter is ready...",
      },
    ],
  },
];


function CardCoverArtwork({ card }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`card-image-layer ${
        imageFailed || !card.coverImage ? "is-placeholder" : ""
      }`}
    >
      {card.coverImage && !imageFailed && (
        <img
          src={card.coverImage}
          alt=""
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      )}

      <div className="card-cover-placeholder" aria-hidden="true">
        <small>photo placeholder</small>
      </div>
    </div>
  );
}

export default function BirthdayPhotocards() {
  const [storyCard, setStoryCard] = useState(null);

  const displayStats = useMemo(() => {
    const unlockedCount = photocards.filter((card) => card.unlocked).length;
    const lockedCount = photocards.length - unlockedCount;

    return [
      { label: "Unlocked", value: String(unlockedCount).padStart(2, "0") },
      { label: "Locked", value: String(lockedCount).padStart(2, "0") },
      { label: "Theme", value: "Emerald" },
      { label: "Flower", value: "White Rose" },
    ];
  }, []);

  function openCard(card) {
    setStoryCard(card);
  }

  return (
    <main className="photocard-page">
      <div className="photocard-orb orb-one"></div>
      <div className="photocard-orb orb-two"></div>

      <header className="photocard-topbar">
        <Link to="/birthday-preview">← Birthday Preview</Link>
        <Link to="/birthday-music">🎧 Music Lounge</Link>
      </header>

      <section className="photocard-hero">
        <p>PRIVATE ALBUM VAULT</p>

        <h1>
          Photocard
          <span>Memory Album</span>
        </h1>

        <div className="white-rose-mark">♡</div>

        <p className="photocard-hero-text">
          A silly little collection of photocards.. just some personal touch.
        </p>

        <div className="album-stats">
          {displayStats.map((stat) => (
            <div className="album-stat-card" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>
      </section>



      <section
        className="photocard-grid-section"
        aria-labelledby="photocard-grid-title"
      >
        <header className="photocard-grid-heading">
          <div>
            <span>THE CARD SHELF</span>
            <h2 id="photocard-grid-title">Choose a card to open</h2>
          </div>

          <p>Tap any card to enter its existing mini story.</p>
        </header>

        <div className="photocard-grid">
          {photocards.map((card, index) => {
            const tiltPattern = [-2.2, 1.4, -0.8, 2, -1.4];

            return (
              <button
                key={card.id}
                type="button"
                className={`photocard card-${card.id} ${
                  card.unlocked ? "" : "locked"
                }`}
                style={{
                  "--card-tilt": `${tiltPattern[index % tiltPattern.length]}deg`,
                }}
                aria-label={`Open ${card.title}`}
                onClick={() => openCard(card)}
              >
                <div className="photocard-inner">
                  <div className="photocard-face photocard-front image-front">
                    <CardCoverArtwork card={card} />
                    <div className="card-image-glow"></div>

                    <div className="card-topline">
                      <span>{card.type}</span>
                      <span>{card.unlocked ? "story" : "locked"}</span>
                    </div>

                    <div className="card-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="front-image-content">
                      <h2>{card.title}</h2>
                      <p>{card.frontText}</p>
                    </div>

                    <div className="card-bottomline">open story</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <PhotocardStoryModal
        card={storyCard}
        cards={photocards}
        onCardChange={(nextCard) => {
          setStoryCard(nextCard);
        }}
        onClose={() => setStoryCard(null)}
      />
    </main>
  );
}
