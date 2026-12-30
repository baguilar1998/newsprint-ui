"use client";

import { type ComponentProps, type ReactNode, useImperativeHandle, useRef } from "react";
import { useMissingPicture } from "../picture/use-missing-picture.ts";
import { FigureWords } from "./figure-words.ts";

export type FigureWidth = "column" | "full";

export interface FigureProps extends ComponentProps<"figure"> {
  /** What the picture shows. */
  caption?: ReactNode;
  /** Who made the picture, or who owns it. */
  credit?: ReactNode;
  /** Use full for a picture that runs to the edges of the screen. It may be cropped. */
  width?: FigureWidth;
}

export function Figure({ caption, credit, width = "column", className, hidden, ref, children, ...props }: FigureProps) {
  const place = useRef<HTMLElement>(null);
  const missing = useMissingPicture(place);
  useImperativeHandle(ref, () => place.current as HTMLElement, []);

  const isFull = width === "full";
  const words = (
    <>
      {caption} {credit && <span className="np-figure-credit">{credit}</span>}
    </>
  );
  return (
    <figure
      {...props}
      ref={place}
      hidden={hidden || missing || !children}
      className={["np-figure", `np-figure-${width}`, isFull && "np-layout", className].filter(Boolean).join(" ")}
    >
      <FigureWords value={{ caption, credit }}>{children}</FigureWords>
      {(caption || credit) && (
        <figcaption className={isFull ? "np-grid" : undefined}>{isFull ? <div>{words}</div> : words}</figcaption>
      )}
    </figure>
  );
}
