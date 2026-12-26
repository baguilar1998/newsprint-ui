import { Children, type ComponentProps, type ReactNode } from "react";

export type ArtworkFactsProps = ComponentProps<"dl">;

export function ArtworkFacts({ className, ...props }: ArtworkFactsProps) {
  return <dl {...props} className={["np-artwork-facts np-layout", className].filter(Boolean).join(" ")} />;
}

export interface FactProps extends ComponentProps<"div"> {
  /** What the fact is about, such as Medium. */
  name: ReactNode;
}

const hasContent = (children: ReactNode) =>
  Children.toArray(children).some((child) => typeof child !== "string" || child.trim() !== "");

export function Fact({ name, className, children, ...props }: FactProps) {
  if (!hasContent(children)) return null;
  return (
    <div {...props} className={["np-fact", className].filter(Boolean).join(" ")}>
      <dt>{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}
