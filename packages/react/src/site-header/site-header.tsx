import { Children, type ComponentProps, type ReactNode } from "react";

export interface SiteHeaderProps extends ComponentProps<"header"> {
  /** The name of the site, or its logo, as a link to its front page. */
  name: ReactNode;
  /** What the links are. It is read out, not shown. */
  label?: string;
  /** What stands at the end, such as a search or sign in button. */
  actions?: ReactNode;
}

const hasContent = (part: ReactNode) => Children.toArray(part).some(Boolean);

export function SiteHeader({ name, label = "Main", actions, className, children, ...props }: SiteHeaderProps) {
  const hasLinks = hasContent(children);
  const hasActions = hasContent(actions);

  return (
    <header {...props} className={["np-site-header np-layout", className].filter(Boolean).join(" ")}>
      <div className="np-grid">
        <div className="np-site-name">{name}</div>
        {(hasLinks || hasActions) && (
          <div className="np-site-header-end">
            {hasLinks && <nav aria-label={label}>{children}</nav>}
            {hasActions && <div className="np-site-header-actions">{actions}</div>}
          </div>
        )}
      </div>
    </header>
  );
}
