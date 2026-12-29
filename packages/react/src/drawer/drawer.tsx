"use client";

import type { MouseEvent } from "react";
import { Dialog, type DialogProps } from "../dialog/index.ts";

export interface DrawerProps extends DialogProps {
  /** The side of the window it comes from, by the direction of reading. Choose the side of the button that opens it. */
  side?: "start" | "end";
}

function followsLink({ target, altKey, ctrlKey, metaKey, shiftKey }: MouseEvent) {
  const link = target instanceof Element && target.closest<HTMLAnchorElement>("a[href]");
  if (!link || altKey || ctrlKey || metaKey || shiftKey) return false;
  return !link.hasAttribute("download") && ["", "_self"].includes(link.target);
}

export function Drawer({ side = "end", className, onClick, ...props }: DrawerProps) {
  return (
    <Dialog
      {...props}
      className={["np-drawer", side === "start" && "np-drawer-start", className].filter(Boolean).join(" ")}
      onClick={(event) => {
        onClick?.(event);
        // Before the browser goes to the link, so that focus can move on to a place on this page.
        if (followsLink(event)) event.currentTarget.close();
      }}
    />
  );
}
