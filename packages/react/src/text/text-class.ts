export type TextSize = "small" | "base" | "reading" | "large";

export type TextTone = "ink" | "soft";

export interface TextClassOptions {
  size?: TextSize;
  tone?: TextTone;
  className?: string;
}

export function textClass({ size = "reading", tone = "ink", className }: TextClassOptions = {}): string {
  return ["np-text", `np-text-${size}`, tone === "soft" && "np-text-soft", className].filter(Boolean).join(" ");
}
