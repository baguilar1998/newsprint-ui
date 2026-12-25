import { Children, type ComponentProps } from "react";
import { AlertIcon, CheckIcon } from "../icons/index.ts";

export type NoticeVariant = "note" | "success" | "error";

export type NoticeSize = "base" | "small";

export interface NoticeProps extends ComponentProps<"div"> {
  /** Error is read out at once, and success when the reader pauses. A note is part of the page. */
  variant?: NoticeVariant;
  /** Use small beside one button or picture. It has no fill. */
  size?: NoticeSize;
  /** Read out before the words, in place of the icon. */
  iconText?: string;
}

const kinds = {
  note: { role: undefined, Icon: undefined, text: "" },
  success: { role: "status", Icon: CheckIcon, text: "Success:" },
  error: { role: "alert", Icon: AlertIcon, text: "Error:" },
};

export function Notice({ variant = "note", size = "base", iconText, className, children, ...props }: NoticeProps) {
  const { role, Icon, text } = kinds[variant];
  const isEmpty = Children.toArray(children).every((child) => child === "");
  const classes = [
    "np-notice",
    `np-notice-${variant}`,
    size === "small" && "np-notice-small",
    isEmpty && "np-notice-empty",
    className,
  ];

  return (
    <div role={role} {...props} className={classes.filter(Boolean).join(" ")}>
      {!isEmpty && Icon && (
        <>
          <Icon className="np-notice-icon" />
          <span className="np-visually-hidden">{iconText ?? text} </span>
        </>
      )}
      {!isEmpty && <div className="np-notice-words">{children}</div>}
    </div>
  );
}
