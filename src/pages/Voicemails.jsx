import { useState } from "react";
import { Link } from "react-router-dom";
import voicemails from "../data/voicemails";

export default function Voicemails() {
  const [selectedVoicemail, setSelectedVoicemail] = useState(null);

  return (
    <main className="voicemail-page">
      <Link to="/" className="voicemail-back-btn">
        ← Back
      </Link>

      <section className="voicemail-header">
        <h1>🎙️ Voicemails</h1>
        <p>
          Tiny pretend voice notes for days when words need to feel a little
          closer.
        </p>
      </section>

      <section className="voicemail-list">
        {voicemails.map((voicemail, index) => (
          <button
            key={index}
            className="voicemail-card"
            onClick={() => setSelectedVoicemail(voicemail)}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <span className="voicemail-emoji">{voicemail.emoji}</span>

            <div className="voicemail-info">
              <h2>{voicemail.title}</h2>
              <p>Tap to read this little voice note</p>
            </div>

            <span className="voicemail-duration">{voicemail.duration}</span>
          </button>
        ))}
      </section>

      {selectedVoicemail && (
        <>
          <div
            className="voicemail-overlay"
            onClick={() => setSelectedVoicemail(null)}
          ></div>

          <article className="voicemail-player">
            <span className="voicemail-player-emoji">
              {selectedVoicemail.emoji}
            </span>

            <p className="voicemail-playing">Now playing...</p>

            <h2>{selectedVoicemail.title}</h2>

            <div className="voicemail-wave">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p className="voicemail-message">
              {selectedVoicemail.message}
            </p>

            <button onClick={() => setSelectedVoicemail(null)}>
              Close
            </button>
          </article>
        </>
      )}

      <p className="voicemail-footer">
        "Some messages do not need to be loud to be heard."
      </p>
    </main>
  );
}