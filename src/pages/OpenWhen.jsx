import { useParams, Link } from "react-router-dom";

const letters = {
  sad: {
    title: "🌧️ For when you're feeling sad",
    text: `Hey...

I know today feels heavy.
But you don’t have to carry it alone.

Breathe. Drink water.
You’re still here — that matters.

This feeling will pass. I promise.`
  },

  anxious: {
    title: "🌪️ For when you're overthinking",
    text: `Hey...

You’re safe right now.
Not every thought deserves your attention.

Slow down.
One breath at a time.

You don’t need to solve everything today.`
  },

  lonely: {
    title: "🌙 For when you feel alone",
    text: `Hey...

You are not invisible.
You are not forgotten.

Even in silence, you matter.

I’m here with you in this moment.`
  }
};

export default function OpenWhen() {
  const { mood } = useParams();

  const letter = letters[mood];

  if (!letter) {
    return (
      <main className="home">
        <h1>💌 Open When...</h1>
        <p>Pick a mood:</p>

        <Link to="/open-when/sad">🌧️ Sad</Link><br />
        <Link to="/open-when/anxious">🌪️ Anxious</Link><br />
        <Link to="/open-when/lonely">🌙 Lonely</Link><br />
      </main>
    );
  }

  return (
    <main className="home">
      <h1>{letter.title}</h1>

      <div className="letter">
        <p>{letter.text}</p>
      </div>

      <Link className="back-btn" to="/">
        ← Back Home
      </Link>
    </main>
  );
}