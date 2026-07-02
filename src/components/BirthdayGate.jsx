import { Link, useLocation } from "react-router-dom";
import BirthdayCountdown from "./BirthdayCountdown";
import useBirthdayCountdown from "../hooks/useBirthdayCountdown";
import { BIRTHDAY_PREVIEW_VALUE } from "../birthdayConfig";

export default function BirthdayGate({ children }) {
  const location = useLocation();
  const { isUnlocked } = useBirthdayCountdown();
  const isPreview = new URLSearchParams(location.search).get("preview") === BIRTHDAY_PREVIEW_VALUE;

  if (isUnlocked || isPreview) {
    return <>{isPreview && !isUnlocked && <div className="birthday-preview-ribbon">Private birthday preview</div>}{children}</>;
  }

  return (
    <main className="birthday-gate-page">
      <div className="birthday-confetti" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <section className="birthday-gate-card">
        <span className="birthday-gift" aria-hidden="true">🎁</span>
        <p className="birthday-eyebrow">a little something is waiting...</p>
        <h1>Birthday Surprise Room</h1>
        <p className="birthday-gate-copy">This door knows exactly when to open. Until then, it is keeping a very sparkly secret.</p>
        <BirthdayCountdown />
        <time dateTime="2026-08-16T00:00:00+05:30">Unlocking 16 August 2026 · 12:00 AM IST</time>
        <Link className="birthday-back-link" to="/">← back to the cozy corner</Link>
      </section>
    </main>
  );
}
