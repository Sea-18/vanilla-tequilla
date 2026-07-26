import { useEffect } from "react";

const CRESCENT_PATTERN = /[🌙🌛🌜☾☽]/g;

function isProtectedInteractiveNode(node) {
  const parent = node.parentElement;

  if (!parent) return false;

  return Boolean(
    parent.closest(
      [
        "button",
        "a",
        "[role='button']",
        ".weather-toggle",
        ".weather-controls",
        ".weather-switcher",
        ".easter-egg-dock",
        ".secret-charm",
        ".charm-secret",
      ].join(",")
    )
  );
}

function removeDecorativeCrescents(root) {
  if (!root || typeof document === "undefined") return;

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT
  );

  const textNodes = [];

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach((node) => {
    if (
      !node.nodeValue ||
      !CRESCENT_PATTERN.test(node.nodeValue) ||
      isProtectedInteractiveNode(node)
    ) {
      CRESCENT_PATTERN.lastIndex = 0;
      return;
    }

    CRESCENT_PATTERN.lastIndex = 0;
    node.nodeValue = node.nodeValue
      .replace(CRESCENT_PATTERN, "")
      .replace(/\s{2,}/g, " ");
  });
}

/*
  Shooting stars are intentionally disabled.

  This component remains mounted only to remove decorative crescent
  characters that may still be rendered by older Home/page markup.
  Interactive moon buttons are preserved.
*/
export default function ShootingStars() {
  useEffect(() => {
    if (typeof document === "undefined") return undefined;

    removeDecorativeCrescents(document.body);

    let animationFrame = null;

    const observer = new MutationObserver((mutations) => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      animationFrame = window.requestAnimationFrame(() => {
        mutations.forEach((mutation) => {
          if (mutation.type === "characterData") {
            removeDecorativeCrescents(
              mutation.target.parentElement
            );
            return;
          }

          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) {
              removeDecorativeCrescents(node.parentElement);
            } else if (node.nodeType === Node.ELEMENT_NODE) {
              removeDecorativeCrescents(node);
            }
          });
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return null;
}
