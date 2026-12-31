import { Button, ChevronDownIcon } from "newsprint-ui";
import { type ComponentProps, type CSSProperties, isValidElement, type ReactNode, useRef, useState } from "react";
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
    <details className="more">
      <summary>
        {title}
        <ChevronDownIcon />
      </summary>
      {children}
    </details>
  );
}

/** Focusable, so that people without a mouse can scroll long lines. */
export function CodeBlock(props: ComponentProps<"pre">) {
  // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling area needs focus
  return <pre tabIndex={0} {...props} />;
}

/** What it copies is read at the moment of the click. */
export function CopyButton({ text }: { text: () => string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <Button variant="text" onClick={copy}>
        {copied ? (
          "Copied"
        ) : (
          <>
            Copy<span className="np-visually-hidden"> the code</span>
          </>
        )}
      </Button>
      <span role="status" className="np-visually-hidden">
        {copied && "Copied"}
      </span>
    </>
  );
}

interface CodeProps extends ComponentProps<"pre"> {
  /** The file that this code belongs in. */
  file?: string;
}

export function Code({ file, ...props }: CodeProps) {
  const block = useRef<HTMLDivElement>(null);
  return (
    <div className="code" ref={block}>
      {file && <div className="code-file">{file}</div>}
      <CodeBlock {...props} />
      <CopyButton text={() => block.current?.querySelector("pre")?.textContent?.trim() ?? ""} />
    </div>
  );
}

/** The file is written after the language: ```tsx src/app.tsx */
function MdxCode(props: ComponentProps<"pre">) {
  const file = isValidElement<{ "data-file"?: string }>(props.children) ? props.children.props["data-file"] : undefined;
  return <Code file={file} {...props} />;
}

const longestWholeWord = 24;

/** A short name such as --np-text-base stays on one line. */
function InlineCode({ children, ...props }: ComponentProps<"code">) {
  const isShort = typeof children === "string" && children.length <= longestWholeWord && !children.includes("\n");
  return (
    <code className={isShort ? "whole-word" : undefined} {...props}>
      {children}
    </code>
  );
}

const PageLink = ({ href = "", ...props }: ComponentProps<"a">) =>
  href.startsWith("/") ? <Link {...props} to={href} /> : <a {...props} href={href} />;

export const mdxComponents = { Title, Poster, Section, More, pre: MdxCode, code: InlineCode, a: PageLink };
