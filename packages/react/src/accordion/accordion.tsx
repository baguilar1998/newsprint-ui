"use client";

import { type ComponentProps, type MouseEvent, type ReactNode, useContext, useId, useRef } from "react";
import { Heading, type HeadingLevel } from "../heading/index.ts";
import { ChevronDownIcon } from "../icons/index.ts";
import { AccordionContext } from "./accordion-context.ts";
import { openInPlace } from "./open-in-place.ts";
import { useOpenByLink } from "./use-open-by-link.ts";

export interface AccordionProps extends ComponentProps<"div"> {
  /** Opening one part closes the others. */
  oneAtATime?: boolean;
}

export function Accordion({ oneAtATime, className, ...props }: AccordionProps) {
  const name = useId();
  return (
    <AccordionContext value={oneAtATime ? name : undefined}>
      <div {...props} className={["np-accordion", className].filter(Boolean).join(" ")} />
    </AccordionContext>
  );
}

export interface AccordionItemProps extends Omit<ComponentProps<"details">, "title"> {
  /** The words that open and close it. */
  title: ReactNode;
  /** The level of its heading in the outline of the page. */
  level?: HeadingLevel;
}

export function AccordionItem({ title, level = 3, name, className, onClick, children, ...props }: AccordionItemProps) {
  const sharedName = useContext(AccordionContext);
  const summary = useRef<HTMLElement>(null);
  useOpenByLink(summary);

  const handleClick = (event: MouseEvent<HTMLDetailsElement>) => {
    onClick?.(event);
    const details = event.currentTarget;
    const pressed = (event.target as Element).closest("a, button, summary");
    if (event.defaultPrevented || pressed !== summary.current || details.open || !details.name) return;
    event.preventDefault();
    openInPlace(details);
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Enter and Space on a summary also send a click
    <details
      suppressHydrationWarning
      {...props}
      name={name ?? sharedName}
      className={["np-accordion-item", className].filter(Boolean).join(" ")}
      onClick={handleClick}
    >
      <summary ref={summary} className="np-accordion-title">
        <Heading level={level} size="large">
          {title}
        </Heading>
        <ChevronDownIcon viewBox="4 0 16 24" />
      </summary>
      <div className="np-accordion-content">
        <AccordionContext value={undefined}>{children}</AccordionContext>
      </div>
    </details>
  );
}
