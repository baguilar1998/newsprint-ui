export type ButtonVariant = "quiet" | "main" | "text";

export type ButtonHover = "underline" | "line";

export interface ButtonClassOptions {
  variant?: ButtonVariant;
  hover?: ButtonHover;
  className?: string;
}

export function buttonClass({ variant = "quiet", hover = "underline", className }: ButtonClassOptions = {}): string {
  return [
    "np-button",
    variant !== "quiet" && `np-button-${variant}`,
    hover === "line" && variant !== "text" && "np-button-hover-line",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
