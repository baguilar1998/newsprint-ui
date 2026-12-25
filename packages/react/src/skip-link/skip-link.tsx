import type { ComponentProps } from "react";

export type SkipLinkProps = ComponentProps<"a">;

export function SkipLink({ href = "#content", className, children = "Skip to content", ...props }: SkipLinkProps) {
  return (
    <a {...props} href={href} className={["np-skip-link", className].filter(Boolean).join(" ")}>
      {children}
    </a>
  );
}
