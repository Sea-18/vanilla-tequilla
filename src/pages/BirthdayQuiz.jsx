import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useWeather } from "../context/WeatherContext";
import { useMusicPlayer } from "../context/MusicPlayerContext";
import { birthdayPlaylist } from "../data/birthdayPlaylist";
import "../styles/birthdayQuiz.css";

const results = {
  emerald: {
    id: "emerald",
    title: "Emerald Main Character",
    emoji: "💚",
    image: "/story-assets/quiz/emerald-main-character.jpg",
    weather: "clear",
    song: "No Way Back",
    description:
      "She is giving comeback-stage energy. Soft heart, dramatic timing, pretty chaos, and somehow still the main character in every scene.",
    tags: ["main character", "comeback energy", "emerald glow"],
  },
  kdrama: {
    id: "kdrama",
    title: "Soft K-drama Lead",
    emoji: "🌧️",
    image: "/story-assets/quiz/soft-kdrama-lead.jpg",
    weather: "rain",
    song: "Moonlight",
    description:
      "She belongs in a rainy window scene with an OST playing in the background. Quiet, emotional, cinematic, and impossible to ignore.",
    tags: ["rain scene", "OST mood", "soft drama"],
  },
  pop: {
    id: "pop",
    title: "Chaotic Pop Princess",
    emoji: "💖",
    image: "/story-assets/quiz/pop-princess.jpg",
    weather: "clear",
    song: "Oops!... I Did It Again",
    description:
      "She is dramatic, funny, iconic, and absolutely not boring. This result is for full pop-girl confidence and unserious legendary behavior.",
    tags: ["pop icon", "chaotic cute", "dramatic entrance"],
  },
  comfort: {
    id: "comfort",
    title: "Moonlight Comfort Girl",
    emoji: "🤍",
    image: "/story-assets/quiz/moonlight-comfort.jpg",
    weather: "snow",
    song: "Yellow",
    description:
      "She is the calm-after-a-long-day type of person. Gentle, warm, soft, and secretly stronger than she thinks.",
    tags: ["soft comfort", "moonlight", "safe place"],
  },
};

const questions = [
  {
    question: "Pick her perfect birthday scene:",
    answers: [
      { text: "A concert stage with emerald lights", result: "emerald" },
      { text: "A rainy K-drama street scene", result: "kdrama" },
      { text: "A glittery pop music video entrance", result: "pop" },
      { text: "A quiet moonlit room with soft music", result: "comfort" },
    ],
  },
  {
    question: "What energy fits her best?",
    answers: [
      { text: "Main character comeback", result: "emerald" },
      { text: "Soft emotional drama lead", result: "kdrama" },
      { text: "Funny, dramatic, iconic chaos", result: "pop" },
      { text: "Gentle comfort person", result: "comfort" },
    ],
  },
  {
    question: "Choose a soundtrack vibe:",
    answers: [
      { text: "No Way Back type confidence", result: "emerald" },
      { text: "Dark romance / night drive", result: "kdrama" },
      { text: "Britney-level pop moment", result: "pop" },
      { text: "Yellow / soft comfort song", result: "comfort" },
    ],
  },
  {
    question: "Pick a tiny birthday gift vibe:",
    answers: [
      { text: "A custom photocard album", result: "emerald" },
      { text: "A handwritten K-drama-style letter", result: "kdrama" },
      { text: "A dramatic playlist and cute chaos", result: "pop" },
      { text: "White roses and a calm message", result: "comfort" },
    ],
  },
  {
    question: "What would she secretly unlock?",
    answers: [
      { text: "A hidden performance card", result: "emerald" },
      { text: "A rainy confession scene", result: "kdrama" },
      { text: "A chaotic inside-joke card", result: "pop" },
      { text: "A soft comfort note", result: "comfort" },
    ],
  },
];

function getSongByTitle(title) {
  return birthdayPlaylist.find((song) => song.title === title);
}

export default function BirthdayQuiz() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState({
    emerald: 0,
    kdrama: 0,
    pop: 0,
    comfort: 0,
  });
  const [finished, setFinished] = useState(false);

  const { setWeather } = useWeather();
  const { playSong } = useMusicPlayer();

  const result = useMemo(() => {
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    return results[winner];
  }, [scores]);

  function answerQuestion(answer) {
    const updatedScores = {
      ...scores,
      [answer.result]: scores[answer.result] + 1,
    };

    setScores(updatedScores);

    if (step === questions.length - 1) {
      const winner = Object.entries(updatedScores).sort((a, b) => b[1] - a[1])[0][0];
      const finalResult = results[winner];

      setWeather(finalResult.weather);
      localStorage.setItem("vanillaTequilaQuizResult", finalResult.id);
      setFinished(true);
      return;
    }

    setStep((current) => current + 1);
  }

  function restartQuiz() {
    setStep(0);
    setScores({
      emerald: 0,
      kdrama: 0,
      pop: 0,
      comfort: 0,
    });
    setFinished(false);
  }

  function playResultSong() {
    const song = getSongByTitle(result.song);

    if (song) {
      playSong(song, [song]);
    }
  }

  const currentQuestion = questions[step];

  return (
    <main className="birthday-quiz-page">
      <section className="birthday-quiz-hero">
        <p className="birthday-quiz-kicker">K-POP / K-DRAMA MINI GAME</p>

        <h1>What Birthday Universe Is She?</h1>

        <p>
          A tiny personality quiz made for Vanilla Tequila energy — dramatic,
          soft, chaotic, musical, and a little too iconic.
        </p>

        <div className="birthday-quiz-actions">
          <Link to="/birthday-preview">← Back to Birthday Preview</Link>
          <Link to="/birthday-photocards">Open Photocards</Link>
        </div>
      </section>

      {!finished ? (
        <section className="quiz-card">
          <div className="quiz-progress">
            <span>
              Question {step + 1} / {questions.length}
            </span>

            <div className="quiz-progress-bar">
              <i style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
            </div>
          </div>

          <h2>{currentQuestion.question}</h2>

          <div className="quiz-answer-grid">
            {currentQuestion.answers.map((answer) => (
              <button key={answer.text} onClick={() => answerQuestion(answer)}>
                {answer.text}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="quiz-result-card">
          <div
            className="quiz-result-image"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.06), rgba(4,8,12,0.82)), url("${result.image}")`,
            }}
          >
            <span>{result.emoji}</span>
          </div>

          <p className="quiz-result-kicker">HER RESULT</p>
          <h2>{result.title}</h2>
          <p className="quiz-result-description">{result.description}</p>

          <div className="quiz-result-tags">
            {result.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="quiz-result-actions">
            <button onClick={playResultSong}>♪ Play result song</button>
            <button onClick={restartQuiz}>Retake quiz</button>
          </div>

          <p className="quiz-unlock-note">
            Result saved. Later, we can use this to unlock a special collectible
            photocard based on her quiz result.
          </p>
        </section>
      )}

      <section className="quiz-personal-note">
        <h2>Personalisation space</h2>
        <p>
          Later we can replace the result placeholders with Pinterest edits,
          K-drama screenshots, custom photocards, or real images that match her
          exact vibe.
        </p>
      </section>
    </main>
  );
}