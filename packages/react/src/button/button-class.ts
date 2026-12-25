export type ButtonVariant = "quiet" | "main";

export interface ButtonClassOptions {
  variant?: ButtonVariant;
  className?: string;
}

export function buttonClass({ variant = "quiet", className }: ButtonClassOptions = {}): string {
  return ["np-button", variant === "main" && "np-button-main", className].filter(Boolean).join(" ");
}
