import type { ComponentProps, ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons/index.ts";
import { findPageRange } from "./page-range.ts";

export interface PaginationLinkProps {
  href: string;
  className: string;
  children: ReactNode;
  rel?: string;
  "aria-label": string;
  "aria-current"?: "page";
}

interface PaginationOptions extends ComponentProps<"nav"> {
  /** The page that is open now. The first page is 1. */
  current: number;
  /** How many pages there are. With one page or none, nothing shows. */
  total: number;
  /** Gives the address of a page. Every number and arrow is then a real link. */
  linkTo?: (page: number) => string;
  /** Draws each link with the Link of your router. Pass on everything that it gets. */
  renderLink?: (props: PaginationLinkProps) => ReactNode;
  /** For a list that changes in place, instead of linkTo. Every number and arrow is then a button. */
  onPageChange?: (page: number) => void;
  /** What these pages are. It is read out, not shown. */
  label?: string;
  /** The name of the arrow to the page before. It is read out, not shown. */
  previousText?: string;
  /** The name of the arrow to the page after. It is read out, not shown. */
  nextText?: string;
  /** The name of each number. It is read out, not shown. Keep the number in it. */
  pageText?: (page: number) => string;
}

type OneWayToMove =
  | { linkTo: (page: number) => string; onPageChange?: never }
  | { onPageChange: (page: number) => void; linkTo?: never; renderLink?: never };

export type PaginationProps = PaginationOptions & OneWayToMove;

export function Pagination({
  current: currentPage,
  total,
  linkTo,
  renderLink = (props) => <a {...props} />,
  onPageChange,
  label = "Pages",
  previousText = "Previous page",
  nextText = "Next page",
  pageText = (page) => `Page ${page}`,
  className,
  ...props
}: PaginationProps) {
  const range = findPageRange(currentPage, total);
  if (!range) return null;
  const { current, last, places } = range;

  const control = (page: number, name: string, content: ReactNode, rel?: "prev" | "next") => {
    const shared = {
      className: "np-pagination-link",
      "aria-label": name,
      "aria-current": page === current ? ("page" as const) : undefined,
      children: <span className="np-pagination-mark">{content}</span>,
    };
    if (linkTo) return renderLink({ ...shared, href: linkTo(page), rel });
    const isPastTheEnd = page < 1 || page > last;
    return (
      <button
        type="button"
        {...shared}
        aria-disabled={isPastTheEnd || undefined}
        onClick={() => {
          if (!isPastTheEnd && page !== current) onPageChange?.(page);
        }}
      />
    );
  };

  const arrow = (page: number, name: string, icon: ReactNode, rel: "prev" | "next") =>
    linkTo && (page < 1 || page > last) ? (
      <li aria-hidden="true">
        <span className="np-pagination-link">
          <span className="np-pagination-mark">{icon}</span>
        </span>
      </li>
    ) : (
      <li>{control(page, name, icon, rel)}</li>
    );

  return (
    <nav aria-label={label} {...props} className={["np-pagination", className].filter(Boolean).join(" ")}>
      {/* biome-ignore lint/a11y/noRedundantRoles: Safari can stop calling it a list when it has no numbers */}
      <ul role="list" className="np-pagination-list" data-few={last <= 5 || undefined}>
        {arrow(current - 1, previousText, <ArrowLeftIcon />, "prev")}
        {places.map(({ key, page, only }) =>
          page ? (
            <li key={key} className={only && `np-pagination-${only}`}>
              {control(page, pageText(page), page)}
            </li>
          ) : (
            <li
              key={key}
              aria-hidden="true"
              className={["np-pagination-gap", only && `np-pagination-${only}`].filter(Boolean).join(" ")}
            >
              …
            </li>
          ),
        )}
        {arrow(current + 1, nextText, <ArrowRightIcon />, "next")}
      </ul>
    </nav>
  );
}
