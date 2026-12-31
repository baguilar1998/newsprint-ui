import type { ComponentProps, ReactNode } from "react";
import { Heading, type HeadingLevel, type HeadingSize } from "../heading/index.ts";
import { textClass } from "../text/index.ts";
import { pictureRatio } from "./picture-ratio.ts";
import { TeaserArticle } from "./teaser-article.tsx";

export type StoryTeaserVariant = "picture" | "list" | "lead" | "opinion";

export interface StoryTeaserProps extends Omit<ComponentProps<"article">, "title"> {
  /** The headline, as a link to the story. */
  title: ReactNode;
  /** An image. Give it a width and a height, so that nothing moves while it loads. */
  picture?: ReactNode;
  /** One or two sentences. */
  summary?: ReactNode;
  /** The small line under it, such as a story label and the author. */
  details?: ReactNode;
  /** Picture hangs above the words. List has a line above it, and stands in a list. Lead and opinion are large, on a block. */
  variant?: StoryTeaserVariant;
  /** The name of a block colour for a lead or an opinion, such as blue. Without it, the theme's own. The others have no block. */
  block?: string;
  /** The level of the headline in the outline of the page. Without it, 2 for a lead and an opinion, and 3 for the others. */
  level?: HeadingLevel;
}

const sizes: Record<StoryTeaserVariant, HeadingSize> = {
  picture: "large",
  list: "large",
  lead: "lead",
  opinion: "display",
};

export function StoryTeaser({
  title,
  picture,
  summary,
  details,
  variant = "picture",
  block,
  level,
  className,
  children,
  ...props
}: StoryTeaserProps) {
  const hasBlock = variant === "lead" || variant === "opinion";
  const content = (
    <>
      {picture && <div className="np-story-teaser-frame">{picture}</div>}
      <div className="np-story-teaser-words" data-np-block={hasBlock ? (block ?? "") : undefined}>
        <Heading level={level ?? (hasBlock ? 2 : 3)} size={sizes[variant]}>
          {title}
        </Heading>
        {summary && (
          <div
            className={textClass({
              size: variant === "opinion" ? "large" : "reading",
              className: "np-story-teaser-summary",
            })}
          >
            {summary}
          </div>
        )}
        {details && (
          <div className={textClass({ size: "base", tone: "soft", className: "np-story-teaser-details" })}>
            {details}
          </div>
        )}
        {children && <div className="np-story-teaser-more">{children}</div>}
      </div>
    </>
  );
  return (
    <TeaserArticle
      {...props}
      className={["np-story-teaser", `np-story-teaser-${variant}`, hasBlock && "np-layout", className]
        .filter(Boolean)
        .join(" ")}
      hasPicture={Boolean(picture)}
      ratio={pictureRatio(picture)}
    >
      {hasBlock ? <div className="np-story-teaser-columns">{content}</div> : content}
    </TeaserArticle>
  );
}
