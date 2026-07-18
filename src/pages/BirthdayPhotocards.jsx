import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PhotocardStoryModal from "../components/PhotocardStoryModal";
import "../styles/birthdayPhotocards.css";
import "../styles/photocardAlbumExperience.css";

const photocards = [
  {
    id: "emerald-girl",
    emoji: "💚",
    title: "Emerald Girl",
    type: "Profile Card",
    frontText: "Vanilla Tequila",
    backTitle: "Favorite Color",
    backText: "Emerald green — because soft things can still glow like royalty.",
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
        text: "This card starts the album with her color — emerald green, soft but powerful.",
      },
      {
        type: "gallery",
        kicker: "placeholder visuals",
        title: "Emerald glow board",
        text: "Later, this can show emerald aesthetic pictures, outfit references, or anything that feels like her.",
        frames: ["emerald light", "soft glow", "green aura"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Color",
        text: "Emerald green — because soft things can still glow like royalty.",
      },
    ],
  },
  {
    id: "no-way-back",
    emoji: "🎧",
    title: "No Way Back",
    type: "Song Card",
    frontText: "ENHYPEN Mode",
    backTitle: "Favorite Song",
    backText:
      "For comeback energy, stage lights, and the feeling of choosing yourself again.",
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
        text: "A comeback-energy card for stage lights, confidence, and main character energy.",
      },
      {
        type: "video",
        kicker: "enhypen clip 01",
        title: "Performance Clip Slot",
        text: "Later, your first ENHYPEN performance clip for No Way Back will appear here.",
        assetLabel: "ENHYPEN clip 01 goes here",
      },
      {
        type: "video",
        kicker: "enhypen clip 02",
        title: "Second Performance Slot",
        text: "Later, your second ENHYPEN performance clip will appear here.",
        assetLabel: "ENHYPEN clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "enhypen gallery",
        title: "ENHYPEN Picture Wall",
        text: "Later, this slide will show ENHYPEN pictures before the final note.",
        frames: ["ENHYPEN pic 01", "ENHYPEN pic 02", "ENHYPEN pic 03"],
      },
      {
        type: "audio",
        kicker: "audio placeholder",
        title: "No Way Back Audio Slot",
        text: "When you provide the audio file, this step will become a real playable song moment.",
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Song",
        text: "For comeback energy, stage lights, and the feeling of choosing yourself again.",
      },
    ],
  },
  {
    id: "moonstruck",
    emoji: "🌙",
    title: "Moonstruck",
    type: "Song Card",
    frontText: "Moonlight Track",
    backTitle: "Soft Night Song",
    backText: "For quiet nights, late thoughts, and moonlight comfort.",
    tag: "night",
    rarity: "rare",
    storyTheme: "violet",
    coverImage: "/story-assets/enhypen/moonstruck-cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "moonlight card",
        title: "Moonstruck",
        text: "Soft night romance, late thoughts, moonlight comfort, and ENHYPEN mood.",
      },
      {
        type: "gallery",
        kicker: "placeholder visuals",
        title: "Moonlight scene",
        text: "Later, this can hold moon photos, night-sky clips, or soft visuals.",
        frames: ["moon", "stars", "soft night"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Soft Night Song",
        text: "For quiet nights, late thoughts, and moonlight comfort.",
      },
    ],
  },
  {
    id: "britney-card",
    emoji: "⭐",
    title: "Britney Mode",
    type: "Artist Card",
    frontText: "Pop Princess Energy",
    backTitle: "Favorite Artist",
    backText:
      "For dramatic entrances, sparkle confidence, and walking like the chorus just started.",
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
        text: "Pop-star confidence, stage sparkle, and dramatic entrance energy.",
      },
      {
        type: "video",
        kicker: "britney clip 01",
        title: "Performance Clip Slot",
        text: "Later, your first Britney performance clip can appear here.",
        assetLabel: "Britney clip 01 goes here",
      },
      {
        type: "video",
        kicker: "britney clip 02",
        title: "Second Performance Slot",
        text: "Later, your second Britney performance clip can appear here.",
        assetLabel: "Britney clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "britney gallery",
        title: "Britney Picture Wall",
        text: "Later, this slide will show Britney pictures before the song and final note.",
        frames: ["Britney pic 01", "Britney pic 02", "Britney pic 03"],
      },
      {
        type: "audio",
        kicker: "audio placeholder",
        title: "Britney Song Slot",
        text: "When you provide the audio, this step becomes the actual clickable song moment.",
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Artist",
        text: "For dramatic entrances, sparkle confidence, and walking like the chorus just started.",
      },
    ],
  },
  {
    id: "katseye-card",
    emoji: "💎",
    title: "KATSEYE",
    type: "K-pop Group Card",
    frontText: "Girl Group Energy",
    backTitle: "KATSEYE Mode",
    backText:
      "For sharp stage presence, cool girl energy, and a photocard that feels like it belongs in a real album.",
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
        text: "A stylish K-pop group card with performance clips, picture-wall energy, and a final note.",
      },
      {
        type: "video",
        kicker: "katseye clip 01",
        title: "Performance Clip Slot",
        text: "Later, your first KATSEYE performance clip can appear here.",
        assetLabel: "KATSEYE clip 01 goes here",
      },
      {
        type: "video",
        kicker: "katseye clip 02",
        title: "Second Performance Slot",
        text: "Later, your second KATSEYE performance clip can appear here.",
        assetLabel: "KATSEYE clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "katseye gallery",
        title: "KATSEYE Picture Wall",
        text: "Later, this slide will show KATSEYE pictures before the final note.",
        frames: ["KATSEYE pic 01", "KATSEYE pic 02", "KATSEYE pic 03"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "KATSEYE Mode",
        text: "For sharp stage presence, cool girl energy, and a photocard that feels like it belongs in a real album.",
      },
    ],
  },
  {
    id: "white-rose",
    emoji: "🤍",
    title: "White Rose",
    type: "Flower Card",
    frontText: "Soft Bloom",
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
        text: "A soft garden-card for her favorite flower: white roses.",
      },
      {
        type: "gallery",
        kicker: "image placeholders",
        title: "White Rose Garden",
        text: "Later, this will show real white rose garden pictures before the final note appears.",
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
    emoji: "⚡",
    title: "Magic Rewatcher",
    type: "Series Card",
    frontText: "5x Rewatch Club",
    backTitle: "Harry Potter Girl",
    backText:
      "Some worlds feel like home, so obviously she had to visit them five times.",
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
        text: "A small magical corner for the girl who rewatched Harry Potter five times.",
      },
      {
        type: "video",
        kicker: "harry potter clip 01",
        title: "Magic Clip Slot",
        text: "Later, your first Harry Potter clip can appear here.",
        assetLabel: "Harry Potter clip 01 goes here",
      },
      {
        type: "video",
        kicker: "harry potter clip 02",
        title: "Second Magic Clip Slot",
        text: "Later, your second Harry Potter clip can appear here.",
        assetLabel: "Harry Potter clip 02 goes here",
      },
      {
        type: "gallery",
        kicker: "magic placeholders",
        title: "Comfort World",
        text: "Later, this can show magical-school visuals, stars, letters, or castle-style scenes.",
        frames: ["spell", "castle", "stars"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Harry Potter Girl",
        text: "Some worlds feel like home, so obviously she had to visit them five times.",
      },
    ],
  },
  {
    id: "jaguar-tiger",
    emoji: "🐆",
    title: "Wild Heart",
    type: "Animal Card",
    frontText: "Jaguar / Tiger",
    backTitle: "Favorite Animals",
    backText:
      "Soft-hearted, but the favorite animals are literally jaguars and tigers. Iconic.",
    tag: "wild",
    rarity: "rare",
    storyTheme: "emerald",
    coverImage: "/story-assets/wild-heart/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "animal card",
        title: "Wild Heart",
        text: "For the soft-hearted girl whose favorite animals are jaguars and tigers.",
      },
      {
        type: "gallery",
        kicker: "wild visuals",
        title: "Jaguars and Tigers",
        text: "Later, this can show her favorite animal visuals in a cinematic way.",
        frames: ["jaguar", "tiger", "wild heart"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Favorite Animals",
        text: "Soft-hearted, but the favorite animals are literally jaguars and tigers. Iconic.",
      },
    ],
  },
  {
    id: "bike-scene",
    emoji: "🏍️",
    title: "Bike Scene",
    type: "Drama Card",
    frontText: "Night Ride",
    backTitle: "Main Character Escape",
    backText: "No destination. Just wind, music, and a scene that looks like freedom.",
    tag: "bike",
    rarity: "cinematic",
    storyTheme: "blue",
    coverImage: "/story-assets/bike/cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "bike card",
        title: "Bike Scene",
        text: "Because she likes bikes, she deserves a cinematic night ride scene.",
      },
      {
        type: "video",
        kicker: "clip placeholder",
        title: "Night Ride Clip Slot",
        text: "Later, your bike or night-road clip can appear here.",
        assetLabel: "bike/night road clip goes here",
      },
      {
        type: "note",
        kicker: "final note",
        title: "Main Character Escape",
        text: "No destination. Just wind, music, and a scene that looks like freedom.",
      },
    ],
  },
  {
    id: "dinner-card",
    emoji: "🍜",
    title: "Dinner Reminder",
    type: "Inside Joke",
    frontText: "Never Eats Dinner",
    backTitle: "Official Warning",
    backText:
      "This photocard is legally allowed to appear whenever she skips dinner.",
    tag: "joke",
    rarity: "chaos",
    storyTheme: "emerald",
    coverImage: "/story-assets/inside-jokes/dinner-cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "inside joke",
        title: "Never Eats Dinner",
        text: "A very serious, very official dinner reminder card.",
      },
      {
        type: "gallery",
        kicker: "food scene placeholders",
        title: "Emergency Dinner Department",
        text: "Later, this can show ramen/food images or a funny custom graphic.",
        frames: ["ramen", "dinner", "warning"],
      },
      {
        type: "note",
        kicker: "final note",
        title: "Official Warning",
        text: "This photocard is legally allowed to appear whenever she skips dinner.",
      },
    ],
  },
  {
    id: "tcs-card",
    emoji: "💼",
    title: "T.C.C.",
    type: "Inside Joke",
    frontText: "Tata Consultancy Cervices",
    backTitle: "Corporate Chaos",
    backText:
      "A highly professional department for emotional damage, eye contact, and unserious drama.",
    tag: "joke",
    rarity: "chaos",
    storyTheme: "blue",
    coverImage: "/story-assets/inside-jokes/tcs-cover.jpg",
    unlocked: true,
    story: [
      {
        type: "intro",
        kicker: "inside joke",
        title: "Tata Consultancy Cervices",
        text: "A corporate department for emotional damage, unserious drama, and eye contact.",
      },
      {
        type: "video",
        kicker: "office chaos placeholder",
        title: "Corporate Drama Slot",
        text: "Later, this can become a fake office-romcom clip or funny graphic.",
        assetLabel: "T.C.C. office chaos clip goes here",
      },
      {
        type: "note",
        kicker: "final note",
        title: "Corporate Chaos",
        text: "A highly professional department for emotional damage, eye contact, and unserious drama.",
      },
    ],
  },
{
  id: "top-ten-songs",
  emoji: "🎼",
  title: "Top 10 Songs",
  type: "Playlist Card",
  frontText: "Her Playlist",
  backTitle: "Random Song Picker",
  backText:
    "A tiny playlist roulette that picks one song from her actual top 10.",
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
      text: "This card holds her actual top 10 songs. Tap through and let fate pick one.",
    },
    {
      type: "randomizer",
      kicker: "playlist roulette",
      title: "Pick Her Song",
      text: "Press the button and one song from her top 10 will be chosen randomly. Later, when you add the audio files, the selected song will start playing too.",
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
      title: "Her Playlist",
      text: "Ten songs, one random mood, and a tiny private concert button made just for her.",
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
        text: "This card opens only when the birthday letter is ready. The seal is still sleeping.",
      },
    ],
  },
];

const albumStats = [
  { label: "Unlocked", value: "12" },
  { label: "Locked", value: "01" },
  { label: "Theme", value: "Emerald" },
  { label: "Flower", value: "White Rose" },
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
        <span>{card.emoji}</span>
        <small>photo placeholder</small>
      </div>
    </div>
  );
}

export default function BirthdayPhotocards() {
  const [activeCard, setActiveCard] = useState(photocards[0]);
  const [storyCard, setStoryCard] = useState(null);
  const albumGridRef = useRef(null);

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
    setActiveCard(card);
    setStoryCard(card);
  }

  function scrollToAlbum() {
    albumGridRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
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
          A collectible album of her favorite things, tiny inside jokes,
          K-pop-style cards, white rose details, emerald foil shine, and locked
          birthday surprises.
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

      <section className="album-showcase" aria-label="Selected photocard">
        <article
          className="album-preview-card album-cover-card"
          aria-live="polite"
        >
          <div className="preview-card-shine"></div>

          <div className="preview-card-header">
            <span>{activeCard.type}</span>
            <span>{activeCard.rarity}</span>
          </div>

          <div className="album-preview-art">
            <CardCoverArtwork key={activeCard.id} card={activeCard} />
          </div>

          <div className="album-preview-copy">
            <div className="preview-emoji">{activeCard.emoji}</div>

            <h2>{activeCard.title}</h2>

            <p>
              {activeCard.unlocked
                ? activeCard.backText
                : "Locked collectible. This one is waiting for the birthday update."}
            </p>

            <div className="album-preview-meta">
              <small>#{activeCard.tag}</small>

              <button type="button" onClick={() => openCard(activeCard)}>
                Open this card →
              </button>
            </div>
          </div>
        </article>

        <div className="album-note">
          <span className="album-note-kicker">collector console</span>
          <h2>Tap. Reveal. Collect.</h2>

          <p>
            Every card keeps its current story, jokes, music moments and
            surprises. The album now simply feels more like a physical
            collection and is easier to explore on both laptops and phones.
          </p>

          <div className="album-note-actions">
            <button type="button" onClick={scrollToAlbum}>
              Open the album
            </button>

            <span>{photocards.length} cards inside</span>
          </div>

          <div className="collection-progress">
            <div>
              <span>Story mode base</span>
              <strong>Ready</strong>
            </div>
            <div className="progress-track">
              <span></span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="photocard-grid-section"
        ref={albumGridRef}
        aria-labelledby="photocard-grid-title"
      >
        <header className="photocard-grid-heading">
          <div>
            <span>THE CARD SHELF</span>
            <h2 id="photocard-grid-title">Choose a card to open</h2>
          </div>

          <p>
            Hover or focus to preview it above. Tap any card to enter its
            existing mini story.
          </p>
        </header>

        <div className="photocard-grid">
          {photocards.map((card, index) => {
            const tiltPattern = [-2.2, 1.4, -0.8, 2, -1.4];
            const isActive = activeCard.id === card.id;

            return (
              <button
                key={card.id}
                type="button"
                className={`photocard card-${card.id} ${
                  card.unlocked ? "" : "locked"
                } ${isActive ? "is-selected" : ""}`}
                style={{
                  "--card-tilt": `${tiltPattern[index % tiltPattern.length]}deg`,
                }}
                aria-label={`Open ${card.title}`}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveCard(card)}
                onFocus={() => setActiveCard(card)}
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
                      <div className="tiny-card-icon">{card.emoji}</div>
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
          setActiveCard(nextCard);
          setStoryCard(nextCard);
        }}
        onClose={() => setStoryCard(null)}
      />
    </main>
  );
}
