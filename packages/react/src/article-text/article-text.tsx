import type { ComponentProps, ReactNode } from "react";

export interface ArticleTextProps extends ComponentProps<"div"> {
  /** What stands to the left of the text, such as a byline. In a narrow space it comes first. */
  aside?: ReactNode;
}

export function ArticleText({ aside, className, children, dangerouslySetInnerHTML, ...props }: ArticleTextProps) {
  const content = { children, dangerouslySetInnerHTML };
  return (
    <div {...props} className={["np-article-text np-layout", className].filter(Boolean).join(" ")}>
      <div className="np-article-text-body">
        {aside && <div className="np-article-text-aside">{aside}</div>}
        <div className="np-article-text-content" {...content} />
      </div>
    </div>
  );
}
