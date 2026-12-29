"use client";

import { Children, type ComponentProps, useRef, useState } from "react";
import { IconButton } from "../icon-button/index.ts";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons/index.ts";
import { useTrack } from "./use-track.ts";

export type CarouselLayout = "row" | "one";

export interface CarouselCount {
  /** The first one that shows in full. */
  first: number;
  /** The last one that shows in full. It is the same as the first when there is only one. */
  last: number;
  total: number;
}

export interface CarouselProps extends ComponentProps<"div"> {
  /** What is inside, such as "Views of the show". It is read out, not shown. */
  label: string;
  /** Row hangs pictures at one height, with the next one partly showing. One shows a single picture at a time. */
  layout?: CarouselLayout;
  /** The name of the arrow that goes back. */
  previousText?: string;
  /** The name of the arrow that goes on. */
  nextText?: string;
  /** The words beside the arrows, such as "1 to 3 of 8". */
  countText?: (count: CarouselCount) => string;
}

const defaultCountText = ({ first, last, total }: CarouselCount) =>
  first === last ? `${first} of ${total}` : `${first} to ${last} of ${total}`;

export function Carousel({
  label,
  layout = "row",
  previousText = "Previous",
  nextText = "Next",
  countText = defaultCountText,
  className,
  children,
  ...props
}: CarouselProps) {
  const list = useRef<HTMLUListElement>(null);
  const { view, goBack, goOn } = useTrack(list);
  const [isSpoken, setIsSpoken] = useState(false);
  const speak = () => setIsSpoken(true);
  const slides = Children.toArray(children);

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for forms
    <div
      role="group"
      aria-label={label}
      {...props}
      className={["np-carousel np-layout", `np-carousel-${layout}`, className].filter(Boolean).join(" ")}
    >
      <ul
        ref={list}
        // biome-ignore lint/a11y/noRedundantRoles: Safari stops calling it a list when it has no bullets
        role="list"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the arrow keys scroll it
        tabIndex={0}
        className="np-carousel-list"
        onFocus={() => setIsSpoken(false)}
      >
        {Children.map(slides, (slide) => (
          <li>{slide}</li>
        ))}
      </ul>
      {slides.length > 1 && (
        <div
          className="np-carousel-controls"
          data-ready={view ? "" : undefined}
          hidden={view?.isAtStart && view.isAtEnd}
        >
          <IconButton
            label={previousText}
            onFocus={speak}
            aria-disabled={view?.isAtStart}
            onClick={view?.isAtStart ? undefined : goBack}
          >
            <ArrowLeftIcon />
          </IconButton>
          <IconButton
            label={nextText}
            onFocus={speak}
            aria-disabled={view?.isAtEnd}
            onClick={view?.isAtEnd ? undefined : goOn}
          >
            <ArrowRightIcon />
          </IconButton>
          <span className="np-carousel-count" dir="auto" aria-live={isSpoken ? "polite" : "off"} aria-atomic="true">
            {view && countText({ first: view.first, last: view.last, total: view.total })}
          </span>
        </div>
      )}
    </div>
  );
}
