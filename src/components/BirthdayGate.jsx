import { Link } from "react-router-dom";
import BirthdayCountdown from "./BirthdayCountdown";
import { getBirthdayAccess } from "../birthdayConfig";

export default function BirthdayGate({ children }) {
  const { unlockedByDate, previewMode, canEnterBirthdayWorld } =
    getBirthdayAccess();

  if (canEnterBirthdayWorld) {
    return (
      <>
        {previewMode && !unlockedByDate && (
          <div className="birthday-preview-ribbon">
            Private birthday preview
          </div>
        )}
        {children}
      </>
    );
  }

  return (
    <main className="birthday-gate-page">
      <div className="birthday-confetti" aria-hidden="true">
        <i /><i /><i /><i /><i /><i />
      </div>

      <section className="birthday-gate-card">
        <span className="birthday-gift" aria-hidden="true">🎁</span>
        <p className="birthday-eyebrow">a little something is waiting...</p>
        <h1>Birthday Surprise Room</h1>
        <p className="birthday-gate-copy">
          This door knows exactly when to open. Until then, it is keeping a
          very sparkly secret.
        </p>
        <BirthdayCountdown />
        <time dateTime="2026-08-16T00:00:00+05:30">
          Unlocking 16 August 2026 · 12:00 AM IST
        </time>
        <Link className="birthday-back-link" to="/birthday-launch">
          ← back to the birthday door
        </Link>
      </section>
    </main>
  );
}
