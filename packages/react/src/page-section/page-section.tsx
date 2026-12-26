import type { ComponentProps, ReactNode } from "react";
import { Heading, type HeadingLevel } from "../heading/index.ts";

export type PageSectionLayout = "beside" | "above";

export interface PageSectionProps extends Omit<ComponentProps<"section">, "title"> {
  /** The heading of this part of the page. */
  title: ReactNode;
  /** Beside puts the heading to the left of the content. Above is for a row of pictures. */
  layout?: PageSectionLayout;
  /** The level of the heading in the outline of the page. */
  level?: HeadingLevel;
}

export function PageSection({ title, layout = "beside", level = 2, className, children, ...props }: PageSectionProps) {
  return (
    <section
      {...props}
      className={["np-page-section np-layout", layout === "above" && "np-page-section-above", className]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="np-grid np-page-section-title">
        <Heading level={level} size="heading">
          {title}
        </Heading>
        {layout === "beside" && children && <div className="np-page-section-content">{children}</div>}
      </div>
      {layout === "above" && children}
    </section>
  );
}
