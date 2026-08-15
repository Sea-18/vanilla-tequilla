import { Link } from "react-router-dom";
import "../styles/birthdayLaunch.css";

export default function BirthdayLaunch() {
  return (
    <main className="birthday-launch-page is-ready">
      <div className="birthday-launch-confetti" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <section className="birthday-launch-card">
        <div className="birthday-launch-gift" aria-hidden="true">
          💌
        </div>

        <p className="birthday-launch-eyebrow">A LITTLE SOMETHING IS READY</p>

        <h1>Your birthday world is ready</h1>

        <p className="birthday-launch-copy">
          The door is open. There is one letter waiting for you before
          everything else begins.
        </p>

        <Link className="birthday-launch-open" to="/birthday-preview?opening=1">
          <span>Open your birthday surprise</span>
          <i aria-hidden="true">→</i>
        </Link>

        <Link className="birthday-launch-home" to="/">
          ← back to the cozy corner
        </Link>
      </section>
    </main>
  );
}
