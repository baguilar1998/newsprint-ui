import type { ComponentProps } from "react";
import { type LinkVariant, linkClass } from "./link-class.ts";

export interface TextLinkProps extends ComponentProps<"a"> {
  /** Use standalone for a link that is not in a sentence. It is at least 44px high. */
  variant?: LinkVariant;
  /** Read out after the words when the link has target="_blank". */
  newTabText?: string;
}

export function TextLink({
  variant,
  newTabText = "(opens in a new tab)",
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <a {...props} className={linkClass({ variant, className })}>
      {children}
      {props.target === "_blank" && <span className="np-visually-hidden"> {newTabText}</span>}
    </a>
  );
}
