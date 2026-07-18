import { Link } from "react-router-dom";
import BirthdayCountdown from "./BirthdayCountdown";
import useBirthdayCountdown from "../hooks/useBirthdayCountdown";
import {
  BIRTHDAY_PREVIEW_VALUE,
  getBirthdayAccess,
} from "../birthdayConfig";

export default function BirthdayTeaser() {
  const { isUnlocked } = useBirthdayCountdown();
  const { previewMode, canEnterBirthdayWorld } = getBirthdayAccess();
  const canOpen = isUnlocked || canEnterBirthdayWorld;
  const destination = previewMode
    ? `/birthday-launch?preview=${BIRTHDAY_PREVIEW_VALUE}`
    : "/birthday-launch";

  return (
    <Link
      className={`birthday-teaser ${canOpen ? "is-ready" : "is-locked"}`}
      to={destination}
    >
      <span className="birthday-teaser-glow" aria-hidden="true" />
      <span className="birthday-teaser-icon" aria-hidden="true">
        {canOpen ? "🎉" : "🔒"}
      </span>

      <div className="birthday-teaser-copy">
        <span className="birthday-teaser-kicker">
          {canOpen ? "the door is open" : "classified birthday business"}
        </span>
        <h2>
          {canOpen
            ? "Your birthday surprise is ready"
            : "Something is waiting for you"}
        </h2>
        <p>
          {canOpen
            ? "Open the door. Your first letter is waiting."
            : "No peeking. The stars are still getting everything ready."}
        </p>
      </div>

      <BirthdayCountdown compact />
      <span className="birthday-teaser-arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
