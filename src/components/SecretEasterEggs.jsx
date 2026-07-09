import { useEffect, useRef, useState } from "react";
import "../styles/easterEggs.css";

const charmSecrets = [
  {
    id: "moon",
    icon: "🌙",
    label: "Moon secret",
    title: "Moon Note",
    message:
      "Don’t forget to smile. Even the moon looks softer when you do. 🤍",
    floatingText: "don’t forget to smile",
  },
  {
    id: "rose",
    icon: "🤍",
    label: "White rose secret",
    title: "White Rose Note",
    message:
      "A white rose for the girl who stays soft even when the world gets loud.",
    floatingText: "soft is still strong",
  },
  {
    id: "cat",
    icon: "🐈",
    label: "Cat secret",
    title: "Emergency Cat Message",
    message:
      "Emergency cat reminder: take care of your knees, because without them you’ll be kneething.",
    floatingText: "kneething approved",
  },
  {
    id: "music",
    icon: "🎧",
    label: "Music secret",
    title: "Main Character Track",
    message:
      "Some songs are not just songs. Some songs feel like a tiny scene made only for you.",
    floatingText: "no way back",
  },
];

const typedSecrets = [
  {
    code: "vanilla tequila",
    title: "Secret Code Found",
    message:
      "Vanilla Tequila mode unlocked. This tiny universe was always made just for you.",
    floatingText: "vanilla tequila",
  },
  {
    code: "no way back",
    title: "Lyric Memory Found",
    message:
      "No way back, only forward — main character energy, soft heart edition.",
    floatingText: "no way back",
  },
  {
    code: "kneething",
    title: "Inside Joke Found",
    message:
      "You found the sacred kneething joke. Congratulations, this website officially trusts you.",
    floatingText: "kneething",
  },
  {
    code: "white rose",
    title: "Hidden Rose Found",
    message:
      "A secret white rose appeared because gentle things deserve to be noticed too.",
    floatingText: "white rose",
  },
];

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()}`;
}

export default function SecretEasterEggs() {
  const [activeSecret, setActiveSecret] = useState(null);
  const [floaters, setFloaters] = useState([]);
  const typedBufferRef = useRef("");
  const toastTimerRef = useRef(null);

  function showFloatingText(text, event) {
    const x = event?.clientX ?? window.innerWidth / 2;
    const y = event?.clientY ?? window.innerHeight / 2;

    const floater = {
      id: createId(),
      text,
      x,
      y,
    };

    setFloaters((current) => [...current, floater]);

    setTimeout(() => {
      setFloaters((current) =>
        current.filter((item) => item.id !== floater.id)
      );
    }, 1800);
  }

  function revealSecret(secret, event) {
    setActiveSecret(secret);
    showFloatingText(secret.floatingText, event);

    clearTimeout(toastTimerRef.current);

    toastTimerRef.current = setTimeout(() => {
      setActiveSecret(null);
    }, 4200);
  }

  useEffect(() => {
    function handleTypedSecret(event) {
      const tagName = event.target?.tagName?.toLowerCase();

      if (
        tagName === "input" ||
        tagName === "textarea" ||
        event.target?.isContentEditable
      ) {
        return;
      }

      if (event.key.length !== 1) return;

      typedBufferRef.current = `${typedBufferRef.current}${event.key.toLowerCase()}`.slice(
        -40
      );

      const matchedSecret = typedSecrets.find((secret) =>
        typedBufferRef.current.endsWith(secret.code)
      );

      if (matchedSecret) {
        revealSecret(matchedSecret);
        typedBufferRef.current = "";
      }
    }

    window.addEventListener("keydown", handleTypedSecret);

    return () => {
      clearTimeout(toastTimerRef.current);
      window.removeEventListener("keydown", handleTypedSecret);
    };
  }, []);

  return (
    <>
      <div className="secret-eggs" aria-label="Hidden website surprises">
        {charmSecrets.map((secret) => (
          <button
            key={secret.id}
            className="secret-egg-button"
            type="button"
            aria-label={secret.label}
            title="tiny secret"
            onClick={(event) => revealSecret(secret, event)}
          >
            {secret.icon}
          </button>
        ))}
      </div>

      {activeSecret && (
        <aside className="secret-toast">
          <p>{activeSecret.title}</p>
          <span>{activeSecret.message}</span>
        </aside>
      )}

      <div className="secret-floater-layer" aria-hidden="true">
        {floaters.map((floater) => (
          <span
            key={floater.id}
            className="secret-floating-text"
            style={{
              left: `${floater.x}px`,
              top: `${floater.y}px`,
            }}
          >
            {floater.text}
          </span>
        ))}
      </div>
    </>
  );
}