"use client";

import type { ComponentProps, KeyboardEvent } from "react";

export interface TabListProps extends ComponentProps<"div"> {
  /** What the tabs are about. It is read out, not shown. */
  label: string;
}

function tabAfter({ key, target, currentTarget }: KeyboardEvent<HTMLElement>) {
  const tabs = [...currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)')];
  const now = tabs.indexOf(target as HTMLElement);
  if (now === -1) return undefined;
  const forward = getComputedStyle(currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
  if (key === "Home") return tabs[0];
  if (key === "End") return tabs.at(-1);
  if (key === forward) return tabs[(now + 1) % tabs.length];
  if (key === "ArrowLeft" || key === "ArrowRight") return tabs.at(now - 1);
}

export function TabList({ label, className, onKeyDown, ...props }: TabListProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      {...props}
      className={["np-tab-list", className].filter(Boolean).join(" ")}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
        const next = tabAfter(event);
        if (!next) return;
        event.preventDefault();
        next.focus();
        next.click();
      }}
    />
  );
}
