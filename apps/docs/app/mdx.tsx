import { Button } from "newsprint-ui";
import { type ComponentProps, type CSSProperties, type ReactNode, useRef, useState } from "react";
import { Link } from "react-router";
import { idOf } from "./pages.ts";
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
    <section className="section" id={idOf(title)}>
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

export function Code(props: ComponentProps<"pre">) {
  const block = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(block.current?.querySelector("pre")?.textContent?.trim() ?? "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="code" ref={block}>
      <CodeBlock {...props} />
      <Button variant="text" onClick={copy}>
        {copied ? "Copied" : "Copy the code"}
      </Button>
      <span role="status" className="np-visually-hidden">
        {copied && "Copied"}
      </span>
    </div>
  );
}

const PageLink = ({ href = "", ...props }: ComponentProps<"a">) =>
  href.startsWith("/") ? <Link {...props} to={href} /> : <a {...props} href={href} />;

export const mdxComponents = { Title, Poster, Section, More, pre: Code, a: PageLink };
