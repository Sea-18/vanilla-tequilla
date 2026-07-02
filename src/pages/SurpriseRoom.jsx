import { Link } from "react-router-dom";
import BirthdayGate from "../components/BirthdayGate";

export default function SurpriseRoom() {
  return (
    <BirthdayGate>
      <main className="birthday-room-preview">
        <section>
          <span className="birthday-gift" aria-hidden="true">🎂</span>
          <p className="birthday-eyebrow">private preview</p>
          <h1>The Surprise Room is ready.</h1>
          <p>This is where each new birthday feature will live. For now, the room is intentionally empty—we add the next surprise only after you approve this countdown.</p>
          <Link to="/">← back home</Link>
        </section>
      </main>
    </BirthdayGate>
  );
}
