function scrollerOf(element: Element) {
  let parent = element.parentElement;
  while (parent && parent !== document.body) {
    const canScroll =
      /auto|scroll/.test(getComputedStyle(parent).overflowY) && parent.scrollHeight > parent.clientHeight;
    if (canScroll) return parent;
    parent = parent.parentElement;
  }
  return document.scrollingElement as HTMLElement | null;
}

/** Scrolls the page so that a part goes back to where it was. */
function holdInPlace(details: HTMLDetailsElement) {
  const { top } = details.getBoundingClientRect();
  const scroller = scrollerOf(details);
  return () => {
    const moved = details.getBoundingClientRect().top - top;
    if (moved) scroller?.scrollBy({ top: moved, behavior: "instant" });
  };
}

const openPartsWith = (name: string) =>
  document.querySelectorAll<HTMLDetailsElement>(`details[open][name="${CSS.escape(name)}"]`);

/** How long a part takes to close, in milliseconds. It is 0 for people who ask for less motion. */
function closingTime(details: HTMLDetailsElement) {
  const { transitionDuration } = getComputedStyle(details, "::details-content");
  return Math.max(...transitionDuration.split(",").map(Number.parseFloat)) * 1000;
}

/** Opening one part can close a long one above it, which would push the pressed title off the screen. */
export function openInPlace(details: HTMLDetailsElement) {
  const putBack = holdInPlace(details);
  const time = Math.max(0, ...[...openPartsWith(details.name)].map(closingTime));
  details.open = true;
  putBack();
  const scroller = scrollerOf(details);
  if (!time || !scroller) return;

  // The browser's own scroll anchoring would correct the same movement a second time.
  scroller.style.setProperty("overflow-anchor", "none");
  const end = performance.now() + time + 100;
  let frame = requestAnimationFrame(function hold(now) {
    if (now > end || !details.isConnected) return stop();
    putBack();
    frame = requestAnimationFrame(hold);
  });
  // The reader's own scrolling wins.
  const stop = () => {
    cancelAnimationFrame(frame);
    scroller.style.removeProperty("overflow-anchor");
    removeEventListener("wheel", stop);
    removeEventListener("touchmove", stop);
  };
  addEventListener("wheel", stop, { passive: true });
  addEventListener("touchmove", stop, { passive: true });
}

/** For a link. The browser scrolls to it straight away, so everything has to be in its final place. */
export function openAtOnce(details: HTMLDetailsElement) {
  const putBack = holdInPlace(details);
  const parts = [details, ...(details.name ? openPartsWith(details.name) : [])];
  for (const part of parts) part.style.setProperty("--np-accordion-time", "0s");
  details.open = true;
  putBack();
  for (const part of parts) part.style.removeProperty("--np-accordion-time");
}
