import type { ComponentProps } from "react";
import { type HeadingSize, headingClass } from "./heading-class.ts";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps extends ComponentProps<"h2"> {
  /** Its place in the outline of the page, from 1 to 6. It also picks a size. */
  level?: HeadingLevel;
  /** How large it looks, when that should differ from its level. */
  size?: HeadingSize;
}

const sizes: Record<HeadingLevel, HeadingSize> = {
  1: "title",
  2: "heading",
  3: "large",
  4: "large",
  5: "large",
  6: "large",
};

export function Heading({ level = 2, size = sizes[level], className, ...props }: HeadingProps) {
  const Element = `h${level}` as const;
  return <Element {...props} className={headingClass({ size, className })} />;
}
