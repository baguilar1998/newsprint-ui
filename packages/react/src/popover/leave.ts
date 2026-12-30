import type { FocusEvent, MouseEvent, ToggleEvent } from "react";
import { followsLink } from "../text-link/follows-link.ts";

function findButton({ currentTarget, nativeEvent }: ToggleEvent<HTMLElement>) {
  if ("source" in nativeEvent) return nativeEvent.source as HTMLElement | null;
  return document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(currentTarget.id)}"]`);
}

/** Safari does not focus a button that is clicked, so it would not know where to return. */
export function rememberButton(event: ToggleEvent<HTMLElement>) {
  const button = event.newState === "open" && findButton(event);
  if (button && button !== document.activeElement) button.focus({ preventScroll: true, focusVisible: false });
}

/** So that it never covers what has focus. */
export function closeWhenFocusLeaves({ currentTarget, relatedTarget }: FocusEvent<HTMLElement>) {
  if (!relatedTarget || currentTarget.contains(relatedTarget)) return;
  const isItsButton = (relatedTarget as HTMLButtonElement).popoverTargetElement === currentTarget;
  if (!isItsButton) currentTarget.hidePopover();
}

/** Before the browser goes to the link, so that focus can move on to a place on this page. */
export function closeOnLink(event: MouseEvent<HTMLElement>) {
  if (followsLink(event)) event.currentTarget.hidePopover();
}
