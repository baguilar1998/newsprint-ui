"use client";

import type { ComponentProps } from "react";
import { closeOnLink, closeWhenFocusLeaves, rememberButton } from "./leave.ts";

export interface PopoverProps extends ComponentProps<"div"> {
  /** The same words as the popoverTarget of the button that opens it. */
  id: string;
  /** What is in it. It is read out, not shown. */
  label: string;
}

export function Popover({ label, className, onBeforeToggle, onBlur, onClick, ...props }: PopoverProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for a form
    // biome-ignore lint/a11y/useKeyWithClickEvents: Enter on a link is a click too
    <div
      popover="auto"
      role="group"
      aria-label={label}
      {...props}
      className={["np-popover", className].filter(Boolean).join(" ")}
      onBeforeToggle={(event) => {
        onBeforeToggle?.(event);
        rememberButton(event);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        closeWhenFocusLeaves(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        closeOnLink(event);
      }}
    />
  );
}
