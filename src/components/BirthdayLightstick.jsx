import { useState } from "react";

const concertColors = ["#ff7ac8", "#9d8cff", "#63dcff", "#ffe176"];
const crowdLights = Array.from({ length: 28 });

export default function BirthdayLightstick() {
  const [waves, setWaves] = useState(0);
  const color = concertColors[waves % concertColors.length];
  const encoreUnlocked = waves >= 7;

  return (
    <section className="concert-card" style={{ "--concert-color": color }}>
      <div className="concert-stage" aria-hidden="true">
        <span className="concert-beam beam-one" />
        <span className="concert-beam beam-two" />
        <span className="concert-stage-moon">★</span>
        <div className="concert-crowd">
          {crowdLights.map((_, index) => (
            <i className={index < Math.min(waves * 4, crowdLights.length) ? "is-lit" : ""} key={index} />
          ))}
        </div>
      </div>

      <div className="concert-copy">
        <p className="birthday-eyebrow">birthday soundcheck</p>
        <h2>Light up her little arena</h2>
        <p>Tap the lightstick to wake the crowd, change the concert color, and build enough energy for a birthday encore.</p>
      </div>

      <button
        className={"lightstick-button " + (waves ? "is-waving" : "")}
        onClick={() => setWaves((current) => current + 1)}
        type="button"
        aria-label="Wave the birthday lightstick"
      >
        <span className="lightstick-globe">★</span>
        <span className="lightstick-neck" />
        <span className="lightstick-handle" />
      </button>

      <div className="concert-energy" aria-live="polite">
        <div className="concert-energy-track">
          <span style={{ width: Math.min((waves / 7) * 100, 100) + "%" }} />
        </div>
        <p>{encoreUnlocked ? "Encore unlocked!" : waves + "/7 crowd energy"}</p>
      </div>

      {encoreUnlocked && (
        <div className="concert-encore">
          <span aria-hidden="true">🎉</span>
          <strong>Birthday encore!</strong>
          <p>The whole tiny arena is shining just for her.</p>
        </div>
      )}
    </section>
  );
}
