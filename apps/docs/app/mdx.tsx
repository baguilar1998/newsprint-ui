import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Canvas, usePrint } from "./print.tsx";

export function Title({ summary, children }: { summary: string; children: string }) {
  return (
    <header className="title">
      <h1>{children}</h1>
      <p>{summary}</p>
    </header>
  );
}

interface PosterProps {
  art: string;
  caption: string;
  /** Makes the example smaller or larger than a poster's usual 4 times. */
  scale?: number;
  children?: ReactNode;
}

export function Poster({ art, caption, scale, children }: PosterProps) {
  return (
    <figure className="poster" style={{ "--poster-scale": scale } as CSSProperties}>
      <Canvas print={usePrint(art)} viewBox="0 0 1200 600">
        {children}
      </Canvas>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function More({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details>
      <summary>{title}</summary>
      {children}
    </details>
  );
}

/** Focusable, so that people without a mouse can scroll long lines. */
export function CodeBlock(props: ComponentProps<"pre">) {
  // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area needs focus
  return <pre tabIndex={0} {...props} />;
}

export const mdxComponents = { Title, Poster, Section, More, pre: CodeBlock };
