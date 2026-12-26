import { type ComponentProps, isValidElement, type ReactNode } from "react";
import { Heading } from "../heading/index.ts";
import { Text } from "../text/index.ts";

export interface ArticleHeaderProps extends Omit<ComponentProps<"header">, "title"> {
  /** The title of the page. More than about 45 characters are set smaller. */
  title: ReactNode;
  /** One or two sentences under the title. */
  summary?: ReactNode;
  /** A story label above the title. */
  label?: ReactNode;
  /** The name of a block colour, such as blue. Without it, the header stays on the page. */
  block?: string;
}

const longTitle = 45;

function lengthOf(words: ReactNode): number {
  if (typeof words === "string" || typeof words === "number") return String(words).length;
  if (Array.isArray(words)) return words.reduce<number>((length, part) => length + lengthOf(part), 0);
  if (isValidElement<{ children?: ReactNode }>(words)) return lengthOf(words.props.children);
  return 0;
}

export function ArticleHeader({ title, summary, label, block, className, children, ...props }: ArticleHeaderProps) {
  return (
    <header
      {...props}
      data-np-block={block}
      className={["np-article-header np-layout", className].filter(Boolean).join(" ")}
    >
      <div className="np-grid">
        {label && <div className="np-article-header-label">{label}</div>}
        <Heading level={1} size={lengthOf(title) > longTitle ? "lead" : "title"}>
          {title}
        </Heading>
        {summary && (
          <Text size="large" className="np-article-header-summary">
            {summary}
          </Text>
        )}
        {children && <div className="np-article-header-details">{children}</div>}
      </div>
    </header>
  );
}
