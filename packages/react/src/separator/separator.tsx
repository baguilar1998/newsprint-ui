import type { ComponentProps, Ref } from "react";

export type SeparatorVariant = "line" | "squares" | "double";

export interface SeparatorProps extends Omit<ComponentProps<"hr">, "ref" | "children"> {
  /** Squares are for a break in a story. Double is for a new part of a page. */
  variant?: SeparatorVariant;
  /** Vertical stands between short things on one row. It is always a thin line, as high as the words. */
  orientation?: "horizontal" | "vertical";
  /** The element: an `<hr>`, or a `<span>` when it is vertical. */
  ref?: Ref<HTMLElement>;
}

export function Separator({ variant = "line", orientation = "horizontal", className, ...props }: SeparatorProps) {
  const classNames = (look: string) => ["np-separator", `np-separator-${look}`, className].filter(Boolean).join(" ");

  if (orientation === "vertical") {
    // biome-ignore lint/a11y/useSemanticElements: an <hr> would end the paragraph that it stands in
    return <span role="separator" aria-orientation="vertical" {...props} className={classNames("vertical")} />;
  }
  return <hr {...(props as ComponentProps<"hr">)} className={classNames(variant)} />;
}
