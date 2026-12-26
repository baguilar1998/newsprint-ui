"use client";

import { type RefObject, useLayoutEffect, useState } from "react";

const isMissing = (picture: HTMLImageElement) =>
  picture.complete && picture.naturalWidth === 0 && Boolean(picture.currentSrc || picture.src);

/** True when no picture inside could load, so that its place can close. */
export function useMissingPicture(place: RefObject<HTMLElement | null>): boolean {
  const [missing, setMissing] = useState(false);

  useLayoutEffect(() => {
    const element = place.current;
    if (!element) return;
    const update = () => {
      const pictures = [...element.querySelectorAll<HTMLImageElement>("img:not(figcaption img, video img)")];
      setMissing(pictures.length > 0 && pictures.every(isMissing));
    };
    update();
    element.addEventListener("error", update, true);
    element.addEventListener("load", update, true);
    const observer = new MutationObserver(update);
    observer.observe(element, { childList: true, subtree: true });
    return () => {
      element.removeEventListener("error", update, true);
      element.removeEventListener("load", update, true);
      observer.disconnect();
    };
  }, [place]);

  return missing;
}
