let activeLocks = 0;
let previousBodyOverflow = "";
let previousHtmlOverflow = "";
let previousBodyPaddingRight = "";
let previousBodyOverscrollBehavior = "";

function getScrollbarWidth() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return 0;
  }

  return Math.max(
    0,
    window.innerWidth - document.documentElement.clientWidth
  );
}

export function acquireBodyScrollLock() {
  if (typeof document === "undefined") {
    return () => {};
  }

  const body = document.body;
  const html = document.documentElement;

  if (activeLocks === 0) {
    previousBodyOverflow = body.style.overflow;
    previousHtmlOverflow = html.style.overflow;
    previousBodyPaddingRight = body.style.paddingRight;
    previousBodyOverscrollBehavior = body.style.overscrollBehavior;

    const scrollbarWidth = getScrollbarWidth();

    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  activeLocks += 1;
  let released = false;

  return () => {
    if (released || typeof document === "undefined") return;

    released = true;
    activeLocks = Math.max(0, activeLocks - 1);

    if (activeLocks !== 0) return;

    body.style.overflow = previousBodyOverflow;
    html.style.overflow = previousHtmlOverflow;
    body.style.paddingRight = previousBodyPaddingRight;
    body.style.overscrollBehavior = previousBodyOverscrollBehavior;
  };
}
