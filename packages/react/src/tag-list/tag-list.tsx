import { Children, type ComponentProps } from "react";

export type TagListProps = ComponentProps<"ul">;

export function TagList({ className, children, ...props }: TagListProps) {
  return (
    // biome-ignore lint/a11y/noRedundantRoles: Safari stops calling it a list when it has no bullets
    <ul role="list" {...props} className={["np-tag-list", className].filter(Boolean).join(" ")}>
      {Children.map(children, (tag) => tag && <li>{tag}</li>)}
    </ul>
  );
}
