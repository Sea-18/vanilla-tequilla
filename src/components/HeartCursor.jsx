import { useEffect } from "react";

export default function HeartCursor() {
  useEffect(() => {
    const createHeart = (e) => {
      const heart = document.createElement("div");

      heart.className = "cursor-heart";
      heart.innerHTML = "💜";

      heart.style.left = e.clientX + "px";
      heart.style.top = e.clientY + "px";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 900);
    };

    window.addEventListener("mousemove", createHeart);

    return () => {
      window.removeEventListener("mousemove", createHeart);
    };
  }, []);

  return null;
}