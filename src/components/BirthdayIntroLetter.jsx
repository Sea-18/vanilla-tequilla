import { useEffect, useState } from "react";

const LETTER_STORAGE_KEY = "vanilla-tequila-birthday-letter-seen-v1";

export default function BirthdayIntroLetter() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenLetter = localStorage.getItem(LETTER_STORAGE_KEY);

    if (!hasSeenLetter) {
      setIsOpen(true);
    }

    const openLetterAgain = () => {
      setIsOpen(true);
    };

    window.addEventListener("open-birthday-letter", openLetterAgain);

    return () => {
      window.removeEventListener("open-birthday-letter", openLetterAgain);
    };
  }, []);

  const enterBirthdayWorld = () => {
    localStorage.setItem(LETTER_STORAGE_KEY, "true");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="birthday-letter-overlay">
      <article className="birthday-letter-modal">
        <span className="birthday-letter-icon">💌</span>

        <p className="birthday-letter-kicker">before the surprise begins</p>

        <h1>Happy Birthday, Vanilla Tequila</h1>

        <div className="birthday-letter-body">
          <p>hey...</p>

          <p>
            This is just a placeholder for now.
          </p>

          <p>
            Later, your real birthday letter will go here — the one written by
            you, in your words, exactly how you want her to read it.
          </p>

          <p>
            For now, this page is keeping the space warm until the real letter
            arrives.
          </p>
        </div>

        <div className="birthday-letter-signature">
          <span>with care,</span>
          <strong>just a hehehehehe guy</strong>
        </div>

        <button onClick={enterBirthdayWorld}>
          Enter the birthday world
        </button>
      </article>
    </div>
  );
}