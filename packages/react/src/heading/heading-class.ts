export type HeadingSize = "large" | "heading" | "lead" | "display" | "title";

export interface HeadingClassOptions {
  size?: HeadingSize;
  className?: string;
}

export function headingClass({ size = "heading", className }: HeadingClassOptions = {}): string {
  return ["np-heading", `np-heading-${size}`, className].filter(Boolean).join(" ");
}
