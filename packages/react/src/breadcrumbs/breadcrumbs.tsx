import { Children, type ComponentProps, type ReactNode } from "react";

export interface BreadcrumbsProps extends ComponentProps<"nav"> {
  /** What this list of links is. It is read out, not shown. */
  label?: string;
  /** The name of this page. It comes last and is not a link. */
  current?: ReactNode;
}

export function Breadcrumbs({ label = "Breadcrumbs", current, className, children, ...props }: BreadcrumbsProps) {
  const links = Children.map(children, (link) => (link ? <li>{link}</li> : null));
  if (!links?.length && !current) return null;
  return (
    <nav aria-label={label} {...props} className={["np-breadcrumbs", className].filter(Boolean).join(" ")}>
      {/* biome-ignore lint/a11y/noRedundantRoles: Safari can stop calling it a list when it has no numbers */}
      <ol role="list">
        {links}
        {current ? <li aria-current="page">{current}</li> : null}
      </ol>
    </nav>
  );
}
