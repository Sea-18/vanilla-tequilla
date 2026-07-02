import { Link } from "react-router-dom";
import BirthdayCountdown from "./BirthdayCountdown";
import useBirthdayCountdown from "../hooks/useBirthdayCountdown";

export default function BirthdayTeaser() {
  const { isUnlocked } = useBirthdayCountdown();

  return (
    <Link className="birthday-teaser" to="/surprise-room">
      <span className="birthday-teaser-glow" aria-hidden="true" />
      <span className="birthday-teaser-icon" aria-hidden="true">{isUnlocked ? "🎉" : "🔒"}</span>
      <div className="birthday-teaser-copy">
        <span className="birthday-teaser-kicker">{isUnlocked ? "the door is open" : "classified birthday business"}</span>
        <h2>Something is waiting for you</h2>
        <p>{isUnlocked ? "Your birthday surprise room is ready." : "No peeking. The stars are still getting everything ready."}</p>
      </div>
      <BirthdayCountdown compact />
      <span className="birthday-teaser-arrow" aria-hidden="true">→</span>
    </Link>
  );
}
