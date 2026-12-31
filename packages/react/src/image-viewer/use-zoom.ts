import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { listenToGestures, middleOf, type Point } from "./gestures.ts";

export const largestZoom = 6;
const buttonStep = 1.5;
const doubleClickZoom = 2.5;

const clamp = (value: number, least: number, most: number) => Math.min(Math.max(value, least), most);

/** Close to 1 counts as 1, so that a pinch can end at the whole picture. */
const allowed = (level: number) => (level < 1.05 ? 1 : Math.min(level, largestZoom));

interface ZoomOptions {
  /** A finger pushed the whole picture away. The number says which side comes in: -1 is the left one. */
  onSwipe: (side: -1 | 1) => void;
}

export function useZoom(stage: RefObject<HTMLElement | null>, { onSwipe }: ZoomOptions) {
  const [level, setLevel] = useState(1);
  const now = useRef(1);
  const swipe = useRef(onSwipe);
  useLayoutEffect(() => {
    swipe.current = onSwipe;
  });

  const [{ zoomTo, reset }] = useState(() => {
    const reset = () => {
      now.current = 1;
      setLevel(1);
    };

    /** What was at one point of the window is at the other point afterwards. */
    const zoomTo = (wanted: number, from?: Point, to = from) => {
      const element = stage.current;
      const sheet = element?.querySelector(".np-image-viewer-sheet");
      if (!element || !sheet) return;
      const middle = middleOf(element);
      const { x, y } = from ?? middle;
      const goal = to ?? middle;
      const before = sheet.getBoundingClientRect();
      const across = clamp((x - before.left) / before.width, 0, 1);
      const down = clamp((y - before.top) / before.height, 0, 1);
      now.current = allowed(wanted);
      flushSync(() => setLevel(now.current));
      const after = sheet.getBoundingClientRect();
      element.scrollLeft += after.left + across * after.width - goal.x;
      element.scrollTop += after.top + down * after.height - goal.y;
    };
    return { zoomTo, reset };
  });

  useEffect(
    () =>
      listenToGestures(stage.current!, {
        level: () => now.current,
        zoomTo,
        swipe: (side) => swipe.current(side),
        doubleClick: (point) => zoomTo(now.current > 1 ? 1 : doubleClickZoom, point),
      }),
    [stage, zoomTo],
  );

  return {
    level,
    isZoomed: level > 1,
    in: () => zoomTo(now.current * buttonStep),
    out: () => zoomTo(now.current / buttonStep),
    reset,
  };
}
