import type { MDXComponents, MDXProps } from "mdx/types";
import type { ComponentType } from "react";
import { mdxComponents } from "./mdx.tsx";
import { type Prints, PrintsContext } from "./print.tsx";

interface DocPageProps {
  text: ComponentType<MDXProps>;
  prints?: Prints;
  /** Other components that the text uses. */
  parts?: MDXComponents;
}

/** A page of text outside the components, such as Get started. */
export function DocPage({ text: Text, prints = {}, parts }: DocPageProps) {
  return (
    <article className="page">
      <PrintsContext value={prints}>
        <Text components={{ ...mdxComponents, ...parts }} />
      </PrintsContext>
    </article>
  );
}
