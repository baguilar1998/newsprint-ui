import type { ComponentProps, ReactNode } from "react";

export interface PullQuoteProps extends ComponentProps<"figure"> {
  /** The name of a block colour, such as blue. Without it, the theme's own block colour. */
  block?: string;
  /** Who said it, and where. */
  source?: ReactNode;
}

const longQuote = 70;

export function PullQuote({ block, source, className, children, ...props }: PullQuoteProps) {
  if (!children) return null;
  const long = typeof children === "string" && children.length > longQuote;
  return (
    <figure
      {...props}
      data-np-block={block ?? ""}
      className={["np-pull-quote np-layout", long && "np-pull-quote-long", className].filter(Boolean).join(" ")}
    >
      <blockquote className="np-grid">
        <div className="np-pull-quote-words">{children}</div>
      </blockquote>
      {source && (
        <figcaption className="np-grid">
          <div className="np-pull-quote-source">{source}</div>
        </figcaption>
      )}
    </figure>
  );
}
