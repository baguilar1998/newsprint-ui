export type LinkVariant = "inline" | "standalone";

export interface LinkClassOptions {
  variant?: LinkVariant;
  className?: string;
}

export function linkClass({ variant = "inline", className }: LinkClassOptions = {}): string {
  return ["np-link", variant === "standalone" && "np-link-standalone", className].filter(Boolean).join(" ");
}
