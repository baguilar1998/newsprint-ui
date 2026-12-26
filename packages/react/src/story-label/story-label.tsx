import type { ComponentProps } from "react";

export interface StoryLabelProps extends ComponentProps<"span"> {
  /** The name of the category's block colour, such as blue. Without it, there is no square. */
  block?: string;
}

export function StoryLabel({ block, className, children, ...props }: StoryLabelProps) {
  if (!children) return null;
  return (
    <span {...props} className={["np-story-label", className].filter(Boolean).join(" ")}>
      {block && <span aria-hidden="true" className="np-story-label-square" data-np-block={block} />}
      {children}
    </span>
  );
}
