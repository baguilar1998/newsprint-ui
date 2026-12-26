import { Children, type ComponentProps, type ReactNode } from "react";

export interface SiteFooterProps extends ComponentProps<"footer"> {
  /** The name of the site: words, a link or a logo. */
  name?: ReactNode;
  /** What the links are. It is read out, not shown. */
  label?: string;
  /** Small words at the end, such as an address or a copyright line. */
  note?: ReactNode;
}

const hasContent = (part: ReactNode) => Children.toArray(part).some(Boolean);

export function SiteFooter({ name, label = "Footer", note, className, children, ...props }: SiteFooterProps) {
  return (
    <footer {...props} className={["np-site-footer np-layout", className].filter(Boolean).join(" ")}>
      <div className="np-grid">
        {hasContent(name) && <div className="np-site-name">{name}</div>}
        {hasContent(children) && <nav aria-label={label}>{children}</nav>}
        {hasContent(note) && <div className="np-site-footer-note">{note}</div>}
      </div>
    </footer>
  );
}
