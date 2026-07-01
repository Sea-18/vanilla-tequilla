import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const breathingSteps = [
  {
    label: "Inhale",
    instruction: "Breathe in slowly",
    className: "inhale",
  },
  {
    label: "Hold",
    instruction: "Hold it gently",
    className: "hold",
  },
  {
    label: "Exhale",
    instruction: "Let it go slowly",
    className: "exhale",
  },
];

export default function Breathing() {
  const [stepIndex, setStepIndex] = useState(0);

  const currentStep = breathingSteps[stepIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex((current) => (current + 1) % breathingSteps.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="breathing-page">
      <Link to="/" className="breathing-back-btn">
        ← Back
      </Link>

      <section className="breathing-header">
        <h1>☁️ Breathe With Me</h1>
        <p>
          For moments when everything feels too loud. Just follow the circle.
        </p>
      </section>

      <section className="breathing-card">
        <div className={`breathing-circle ${currentStep.className}`}>
          <span>{currentStep.label}</span>
        </div>

        <h2>{currentStep.instruction}</h2>

        <p className="breathing-count">4 seconds</p>

        <div className="breathing-steps">
          {breathingSteps.map((step, index) => (
            <span
              key={step.label}
              className={index === stepIndex ? "active" : ""}
            >
              {step.label}
            </span>
          ))}
        </div>
      </section>

      <p className="breathing-footer">
        "You do not have to fix everything right now. Just breathe."
      </p>
    </main>
  );
}