import type { ComponentProps, ReactNode } from "react";

export function Summary({ children }: { children: ReactNode }) {
  return <p className="summary">{children}</p>;
}

/** Focusable, so that people without a mouse can scroll long lines. */
export function CodeBlock(props: ComponentProps<"pre">) {
  // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area needs focus
  return <pre tabIndex={0} {...props} />;
}

export const mdxComponents = { Summary, pre: CodeBlock };
