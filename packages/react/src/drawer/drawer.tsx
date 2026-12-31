"use client";

import { Dialog, type DialogProps } from "../dialog/index.ts";
import { followsLink } from "../text-link/follows-link.ts";

export interface DrawerProps extends DialogProps {
  /** The side of the window it comes from, by the direction of reading. Choose the side of the button that opens it. */
  side?: "start" | "end";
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
