import { Link, useLocation } from "react-router-dom";
import BirthdayCountdown from "../components/BirthdayCountdown";
import useBirthdayCountdown from "../hooks/useBirthdayCountdown";
import {
  BIRTHDAY_PREVIEW_VALUE,
  enableBirthdayPreviewSession,
  getBirthdayAccess,
} from "../birthdayConfig";
import "../styles/birthdayLaunch.css";

export default function BirthdayLaunch() {
  const location = useLocation();
  const { isUnlocked } = useBirthdayCountdown();
  const params = new URLSearchParams(location.search);
  const previewFromUrl =
    params.get("preview") === BIRTHDAY_PREVIEW_VALUE ||
    params.get("token") === BIRTHDAY_PREVIEW_VALUE;

  if (previewFromUrl) {
    enableBirthdayPreviewSession();
  }

  const { previewMode } = getBirthdayAccess();
  const canOpen = isUnlocked || previewMode;

  const openingLink = previewMode
    ? `/birthday-preview?opening=1&preview=${BIRTHDAY_PREVIEW_VALUE}`
    : "/birthday-preview?opening=1";

  return (
    <main className={`birthday-launch-page ${canOpen ? "is-ready" : "is-waiting"}`}>
      <div className="birthday-launch-confetti" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </div>

      <section className="birthday-launch-card">
        {previewMode && !isUnlocked && (
          <div className="birthday-launch-preview-badge">
            Private birthday preview
          </div>
        )}

        <div className="birthday-launch-gift" aria-hidden="true">
          {canOpen ? "💌" : "🎁"}
        </div>

        <p className="birthday-launch-eyebrow">
          {canOpen ? "THE WAIT IS OVER" : "A LITTLE SOMETHING IS WAITING"}
        </p>

        <h1>
          {canOpen
            ? "Your birthday world is ready"
            : "Not yet, Vanilla Tequila…"}
        </h1>

        <p className="birthday-launch-copy">
          {canOpen
            ? "The door is finally open. There is one letter waiting for you before everything else begins."
            : "The stars are still arranging the lights, the roses, the music, and a few questionable surprises."}
        </p>

        <BirthdayCountdown />

        {!canOpen && (
          <time dateTime="2026-08-16T00:00:00+05:30">
            Unlocking 16 August 2026 · 12:00 AM IST
          </time>
        )}

        {canOpen ? (
          <Link className="birthday-launch-open" to={openingLink}>
            <span>Open your birthday surprise</span>
            <i aria-hidden="true">→</i>
          </Link>
        ) : (
          <div className="birthday-launch-sealed" aria-disabled="true">
            <span>🔒</span>
            <p>This door will open on its own when the countdown ends.</p>
          </div>
        )}

        <Link className="birthday-launch-home" to="/">
          ← back to the cozy corner
        </Link>
      </section>
    </main>
  );
}
