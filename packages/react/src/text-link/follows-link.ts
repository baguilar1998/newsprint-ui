import type { MouseEvent } from "react";

/** Whether a click leaves for another place in this window, and not for a new tab or a file. */
export function followsLink({ target, altKey, ctrlKey, metaKey, shiftKey }: MouseEvent) {
  const link = target instanceof Element && target.closest<HTMLAnchorElement>("a[href]");
  if (!link || altKey || ctrlKey || metaKey || shiftKey) return false;
  return !link.hasAttribute("download") && ["", "_self"].includes(link.target);
}
