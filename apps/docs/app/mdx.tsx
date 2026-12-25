import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { usePageColour } from "./page-colour.ts";

export function Title({ summary, children }: { summary: string; children: string }) {
  const longestWord = Math.max(...children.split(" ").map((word) => word.length));
  return (
    <header
      className="title bleed"
      data-np-block={usePageColour()}
      style={{ "--letters": longestWord } as CSSProperties}
    >
      <h1>{children}</h1>
      <p>{summary}</p>
    </header>
  );
}

export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <p className="pull-quote bleed" data-np-block={usePageColour()}>
      {children}
    </p>
  );
}

/** Focusable, so that people without a mouse can scroll long lines. */
export function CodeBlock(props: ComponentProps<"pre">) {
  // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area needs focus
  return <pre tabIndex={0} {...props} />;
}

export const mdxComponents = { Title, PullQuote, pre: CodeBlock };
