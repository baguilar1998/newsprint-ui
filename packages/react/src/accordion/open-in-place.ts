function scrollerOf(element: Element) {
  let parent = element.parentElement;
  while (parent && parent !== document.body) {
    const canScroll =
      /auto|scroll/.test(getComputedStyle(parent).overflowY) && parent.scrollHeight > parent.clientHeight;
    if (canScroll) return parent;
    parent = parent.parentElement;
  }
  return document.scrollingElement;
}

/** Opening one part can close a long one above it, which would push the pressed title off the screen. */
export function openInPlace(details: HTMLDetailsElement) {
  const { top } = details.getBoundingClientRect();
  details.open = true;
  const moved = details.getBoundingClientRect().top - top;
  scrollerOf(details)?.scrollBy({ top: moved, behavior: "instant" });
}
