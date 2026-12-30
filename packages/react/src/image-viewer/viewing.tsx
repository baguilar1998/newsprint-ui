"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef } from "react";
import { IconButton } from "../icon-button/index.ts";
import { ArrowLeftIcon, ArrowRightIcon, ZoomInIcon, ZoomOutIcon } from "../icons/index.ts";
import type { ImageViewerCount } from "./image-viewer.tsx";
import { LargePicture } from "./large-picture.tsx";
import { largestZoom, useZoom } from "./use-zoom.ts";
import type { PagePicture } from "./viewer-context.ts";

export interface ViewingWords {
  zoomInText: string;
  zoomOutText: string;
  previousText: string;
  nextText: string;
  countText: (count: ImageViewerCount) => string;
  loadingText: string;
  missingText: string;
}

interface ViewingProps {
  label: string;
  words: ViewingWords;
  pictures: PagePicture[];
  index: number;
  /** After a move, screen readers also get what the new picture shows. */
  hasMoved: boolean;
  onMove: (index: number) => void;
}

const directions: Record<string, [x: number, y: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** How much of the window one arrow key moves a zoomed picture. */
const keyStep = 0.15;

function PressButton({
  label,
  isAtEnd,
  onPress,
  children,
}: {
  label: string;
  isAtEnd: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <IconButton label={label} aria-disabled={isAtEnd || undefined} onClick={isAtEnd ? undefined : onPress}>
      {children}
    </IconButton>
  );
}

const describe = ({ place }: PagePicture) => {
  const picture = place.querySelector("img, [role='img']");
  const words = picture?.getAttribute("alt") || picture?.getAttribute("aria-label");
  return words || place.closest("figure")?.querySelector("figcaption")?.textContent;
};

export function Viewing({ label, words, pictures, index, hasMoved, onMove }: ViewingProps) {
  const stage = useRef<HTMLDivElement>(null);
  const shown = pictures[index];
  const isFirst = index === 0;
  const isLast = index >= pictures.length - 1;

  const isRightToLeft = () => getComputedStyle(stage.current!).direction === "rtl";
  const move = (step: -1 | 1) => {
    if (step < 0 ? isFirst : isLast) return;
    zoom.reset();
    onMove(index + step);
  };
  /** Towards the left or the right of the window, whatever the direction of reading is. */
  const moveSideways = (side: number) => move(side > 0 === isRightToLeft() ? -1 : 1);
  const zoom = useZoom(stage, { onSwipe: moveSideways });

  const handleKey = (event: KeyboardEvent) => {
    const { key, target, defaultPrevented, altKey, ctrlKey, metaKey, shiftKey } = event;
    const direction = directions[key];
    const dialog = stage.current!.closest("dialog")!;
    const isHere = target === document.body ? dialog.matches(":modal") : dialog.contains(target as Node);
    if (!direction || !isHere || defaultPrevented || altKey || ctrlKey || metaKey || shiftKey) return;
    if (zoom.isZoomed) {
      const { clientWidth, clientHeight } = stage.current!;
      stage.current!.scrollBy({
        left: direction[0] * clientWidth * keyStep,
        top: direction[1] * clientHeight * keyStep,
        behavior: "instant",
      });
    } else if (direction[0]) moveSideways(direction[0]);
    else return;
    event.preventDefault();
  };
  const latestKey = useRef(handleKey);
  useLayoutEffect(() => {
    latestKey.current = handleKey;
  });
  useEffect(() => {
    // A click on the picture leaves the focus on no element at all, so the dialog would miss the keys.
    const listen = (event: KeyboardEvent) => latestKey.current(event);
    document.addEventListener("keydown", listen);
    return () => document.removeEventListener("keydown", listen);
  }, []);

  if (!shown) return null;
  const { caption, credit } = shown;
  const count = words.countText({ current: index + 1, total: pictures.length });

  return (
    <>
      <div className="np-image-viewer-zoom">
        <PressButton label={words.zoomOutText} isAtEnd={!zoom.isZoomed} onPress={zoom.out}>
          <ZoomOutIcon />
        </PressButton>
        <PressButton label={words.zoomInText} isAtEnd={zoom.level >= largestZoom} onPress={zoom.in}>
          <ZoomInIcon />
        </PressButton>
      </div>
      <figure className="np-image-viewer-figure">
        <div
          ref={stage}
          className="np-image-viewer-stage"
          data-zoomed={zoom.isZoomed ? "" : undefined}
          tabIndex={-1}
          {...(zoom.isZoomed && { tabIndex: 0, role: "group", "aria-label": label })}
        >
          <LargePicture
            key={index}
            zoom={zoom.level}
            picture={shown.picture}
            large={shown.large}
            loadingText={words.loadingText}
            missingText={words.missingText}
          />
        </div>
        {(caption || credit) && (
          <figcaption className="np-image-viewer-caption">
            {caption} {credit && <span className="np-image-viewer-credit">{credit}</span>}
          </figcaption>
        )}
      </figure>
      {pictures.length > 1 && (
        <div className="np-image-viewer-moves">
          <PressButton label={words.previousText} isAtEnd={isFirst} onPress={() => move(-1)}>
            <ArrowLeftIcon />
          </PressButton>
          <PressButton label={words.nextText} isAtEnd={isLast} onPress={() => move(1)}>
            <ArrowRightIcon />
          </PressButton>
          <span className="np-image-viewer-count" dir="auto" aria-hidden="true">
            {count}
          </span>
          <span className="np-visually-hidden" aria-live="polite" aria-atomic="true">
            {[count, hasMoved && describe(shown)].filter(Boolean).join(". ")}
          </span>
        </div>
      )}
    </>
  );
}
