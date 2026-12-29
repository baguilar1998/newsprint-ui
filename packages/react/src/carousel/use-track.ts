import { type RefObject, useEffect, useRef, useState } from "react";
import { isRightToLeft, measureTrack, nextPosition, previousPosition, tolerance, type View, viewAt } from "./track.ts";

const quietTime = 150;
/** Long enough for a slow computer to draw the next step of a movement. */
const giveUpTime = 1000;

const isSame = (one: View | undefined, other: View) =>
  one !== undefined && (Object.keys(other) as (keyof View)[]).every((key) => one[key] === other[key]);

/** Says which slides show, and moves to others. Before the browser has measured them there is no view. */
export function useTrack(list: RefObject<HTMLElement | null>) {
  const [view, setView] = useState<View>();
  const goal = useRef<number | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [{ update, settleLater }] = useState(() => {
    const update = () => {
      if (!list.current) return;
      const track = measureTrack(list.current);
      const next = viewAt(track, goal.current ?? track.position);
      setView((current) => (isSame(current, next) ? current : next));
    };
    const settleLater = () => {
      clearTimeout(timer.current);
      timer.current = setTimeout(
        () => {
          goal.current = undefined;
          update();
        },
        goal.current === undefined ? quietTime : giveUpTime,
      );
    };
    return { update, settleLater };
  });

  useEffect(() => {
    const element = list.current;
    if (!element) return;

    // Not scrollend: Chromium leaves it out when a new movement starts just as the last one ends.
    const handleScroll = () => {
      const hasArrived = Math.abs(Math.abs(element.scrollLeft) - (goal.current ?? Number.NaN)) <= tolerance;
      if (hasArrived) goal.current = undefined;
      settleLater();
    };

    const sizes = new ResizeObserver(update);
    const watchSizes = () => {
      sizes.disconnect();
      for (const watched of [element, ...element.children]) sizes.observe(watched);
    };
    const slides = new MutationObserver(watchSizes);

    watchSizes();
    slides.observe(element, { childList: true });
    element.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timer.current);
      element.removeEventListener("scroll", handleScroll);
      sizes.disconnect();
      slides.disconnect();
    };
  }, [list, update, settleLater]);

  const move = (findPosition: typeof nextPosition) => {
    const element = list.current;
    if (!element) return;
    const track = measureTrack(element);
    // A second press during the movement counts from where the first one goes.
    const position = findPosition(track, goal.current ?? track.position);
    goal.current = position;
    element.scrollTo({
      left: isRightToLeft(element) ? -position : position,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
    update();
    settleLater();
  };

  return { view, goBack: () => move(previousPosition), goOn: () => move(nextPosition) };
}
