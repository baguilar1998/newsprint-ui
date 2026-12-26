"use client";

import { type ComponentProps, type ReactNode, useId, useImperativeHandle, useRef } from "react";
import { headingClass } from "../heading/index.ts";
import { IconButton } from "../icon-button/index.ts";
import { CloseIcon } from "../icons/index.ts";
import { requestClose } from "./close.ts";
import { useModal } from "./use-modal.ts";

export interface DialogProps extends Omit<ComponentProps<"dialog">, "title"> {
  /** What the dialog is about. It is read out when it opens. */
  title: ReactNode;
  /** Whether it is open, when your own state holds it. Without it, use a ref and showModal(). */
  open?: boolean;
  /** What the close button does. It is read out, and shown when the mouse rests on it. */
  closeText?: string;
  /** Use closerequest to keep it open after a click outside, such as for a long form. */
  closedby?: "any" | "closerequest" | "none";
}

// Firefox starts on the first button unless this attribute is there, and React leaves it out in the browser.
const startHere = (title: HTMLElement | null) => title?.setAttribute("autofocus", "");

export function Dialog({
  ref,
  title,
  open,
  closeText = "Close",
  closedby = "any",
  className,
  onCancel,
  onClose,
  children,
  ...props
}: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useImperativeHandle(ref, () => dialog.current!, []);
  useModal(dialog, { open, closedby });

  return (
    <dialog
      aria-labelledby={titleId}
      data-np-scheme=""
      {...props}
      ref={dialog}
      closedby={closedby}
      className={["np-dialog", className].filter(Boolean).join(" ")}
      onCancel={(event) => {
        if (event.target === event.currentTarget) onCancel?.(event);
      }}
      onClose={(event) => {
        const { target, currentTarget } = event;
        if (target === currentTarget && !currentTarget.open) onClose?.(event);
      }}
    >
      <div className="np-dialog-top">
        <h2
          ref={startHere}
          id={titleId}
          tabIndex={-1}
          className={headingClass({ className: "np-dialog-title" })}
          style={{ outline: "none" }}
        >
          {title}
        </h2>
        <IconButton
          variant="text"
          label={closeText}
          className="np-dialog-close"
          onClick={() => requestClose(dialog.current!)}
        >
          <CloseIcon />
        </IconButton>
      </div>
      <div className="np-dialog-content">{children}</div>
    </dialog>
  );
}

export type DialogActionsProps = ComponentProps<"div">;

export function DialogActions({ className, ...props }: DialogActionsProps) {
  return <div {...props} className={["np-dialog-actions", className].filter(Boolean).join(" ")} />;
}
