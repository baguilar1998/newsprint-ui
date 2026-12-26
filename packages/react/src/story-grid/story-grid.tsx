import { Children, type ComponentProps } from "react";

export type StoryGridLayout = "pictures" | "list";

export interface StoryGridProps extends ComponentProps<"ul"> {
  /** Pictures hang in a row at one height. List puts rows in two or three columns. */
  layout?: StoryGridLayout;
}

export function StoryGrid({ layout = "pictures", className, children, ...props }: StoryGridProps) {
  return (
    <ul
      // biome-ignore lint/a11y/noRedundantRoles: Safari stops calling it a list when it has no bullets
      role="list"
      {...props}
      className={["np-story-grid", `np-story-grid-${layout}`, className].filter(Boolean).join(" ")}
    >
      {Children.map(children, (story) => story && <li>{story}</li>)}
    </ul>
  );
}
