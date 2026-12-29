"use client";

import type { ComponentProps } from "react";
import { useWordsAreThere } from "../loading/use-words-are-there.ts";
import { Press, Shapes } from "./spinner-art.tsx";

export interface SpinnerProps extends Omit<ComponentProps<"span">, "children"> {
  /** Use shapes in a line of text, and print where a picture or a part of the page will be. */
  variant?: "shapes" | "print";
  /** The words shown and read out while loading. */
  loadingText?: string;
  /** Leaves the words to screen readers, and to people who ask for less motion. */
  hideText?: boolean;
  /** The name of a block colour, such as blue. Without it, the theme's own block colour is used. */
  block?: string;
}

export function Spinner({
  variant = "shapes",
  loadingText = "Loading…",
  hideText,
  block,
  className,
  ...props
}: SpinnerProps) {
  const wordsAreThere = useWordsAreThere();
  const Art = variant === "print" ? Press : Shapes;
  return (
    <span {...props} className={["np-spinner", `np-spinner-with-${variant}`, className].filter(Boolean).join(" ")}>
      <span className="np-visually-hidden" role="status">
        {wordsAreThere ? loadingText : ""}
      </span>
      <span aria-hidden="true" className="np-spinner-art">
        <Art block={block} />
      </span>
      <span
        aria-hidden="true"
        className={["np-spinner-words", hideText && "np-spinner-words-hidden"].filter(Boolean).join(" ")}
      >
        {loadingText}
      </span>
    </span>
  );
}
