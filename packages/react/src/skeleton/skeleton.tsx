import type { ComponentProps, CSSProperties } from "react";

interface SkeletonOptions extends Omit<ComponentProps<"span">, "children"> {
  /** How many lines of words to stand for. The last one is shorter. */
  lines?: number;
  /** The width of the picture to come, in pixels. Give a height too, as on an image. */
  width?: number;
  /** The height of the picture to come, in pixels. */
  height?: number;
}

/** The docs page shows only the options above, so this has just the rule: a width and a height, or neither. */
export type SkeletonProps = SkeletonOptions &
  ({ width: number; height: number } | { width?: undefined; height?: undefined });

export function Skeleton({ lines = 1, width, height, className, style, ...props }: SkeletonProps) {
  const isPicture = Boolean(width && height);
  const size = { "--np-skeleton-width": width, "--np-skeleton-height": height } as CSSProperties;
  return (
    <span
      aria-hidden="true"
      {...props}
      className={["np-skeleton", isPicture && "np-skeleton-picture", className].filter(Boolean).join(" ")}
      style={isPicture ? { ...size, ...style } : style}
    >
      {!isPicture &&
        // biome-ignore lint/suspicious/noArrayIndexKey: the lines are all the same
        Array.from({ length: lines }, (_, index) => <span key={index} className="np-skeleton-line" />)}
    </span>
  );
}
