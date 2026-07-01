import { useState, useEffect } from "react";

export function useTypeEffect(text, speed = 30, shouldType = false) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!shouldType) {
      setDisplayedText(text);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, shouldType]);

  return displayedText;
}