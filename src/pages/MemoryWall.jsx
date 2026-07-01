import { Link } from "react-router-dom";
import memories from "../data/memories";

export default function MemoryWall() {
  return (
    <main className="memory-page">
      <Link to="/" className="memory-back-btn">
        ← Back
      </Link>

      <section className="memory-header">
        <h1>📸 Memory Wall</h1>
        <p>
          Tiny little memories, jokes, and soft reminders collected in one place.
        </p>
      </section>

      <section className="memory-grid">
        {memories.map((memory, index) => (
          <article
            key={index}
            className="memory-card"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <div className="memory-emoji">{memory.emoji}</div>
            <h2>{memory.title}</h2>
            <p>{memory.text}</p>
          </article>
        ))}
      </section>

      <p className="memory-footer">
        "Some memories are small, but they still glow."
      </p>
    </main>
  );
}