export type ButtonVariant = "quiet" | "main";

export type ButtonHover = "underline" | "line";

export interface ButtonClassOptions {
  variant?: ButtonVariant;
  hover?: ButtonHover;
  className?: string;
}

export function buttonClass({ variant = "quiet", hover = "underline", className }: ButtonClassOptions = {}): string {
  return ["np-button", variant === "main" && "np-button-main", hover === "line" && "np-button-hover-line", className]
    .filter(Boolean)
    .join(" ");
}
