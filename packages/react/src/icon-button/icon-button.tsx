import type { ReactNode } from "react";
import { Button, type ButtonProps } from "../button/index.ts";

export interface IconButtonProps
  extends Omit<ButtonProps, "aria-label" | "children" | "hover" | "loading" | "loadingText"> {
  /** What the button does. It is read out, and shown when the mouse rests on it. */
  label: string;
  /** The icon. Any svg works. */
  children: ReactNode;
}

export function IconButton({ label, className, children, ...props }: IconButtonProps) {
  return (
    <Button
      title={label}
      {...props}
      className={["np-icon-button", "np-button-hover-line", className].filter(Boolean).join(" ")}
    >
      {children}
      <span className="np-visually-hidden">{label}</span>
    </Button>
  );
}
