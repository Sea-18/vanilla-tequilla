import { Link } from "react-router-dom";
import BirthdayGate from "../components/BirthdayGate";
import BirthdayLightstick from "../components/BirthdayLightstick";

export default function SurpriseRoom() {
  return (
    <BirthdayGate>
      <main className="birthday-room">
        <div className="birthday-room-shell">
          <header className="birthday-room-header">
            <span aria-hidden="true">🎂</span>
            <p className="birthday-eyebrow">welcome to her birthday era</p>
            <h1>Her Birthday Encore</h1>
            <p>A tiny K-pop-inspired concert made for one very important star.</p>
          </header>

          <BirthdayLightstick />

          <Link className="birthday-room-back" to="/">← back home</Link>
        </div>
      </main>
    </BirthdayGate>
  );
}
