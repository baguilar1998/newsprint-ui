import type { ComponentProps, MouseEvent } from "react";
import { type ButtonHover, type ButtonVariant, buttonClass } from "./button-class.ts";

export interface ButtonProps extends ComponentProps<"button"> {
  /** Use main for the most important action in a group, and text for one that matters least, such as Cancel. */
  variant?: ButtonVariant;
  /** Use line to draw a line along the bottom instead of underlining the words. Text buttons are always underlined. */
  hover?: ButtonHover;
  /** Set it to true while an action runs. The button keeps its focus and ignores clicks. */
  loading?: boolean;
  /** The words shown and read out while loading. */
  loadingText?: string;
}

function ignoreClick(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
  event.stopPropagation();
}

export function Button({
  variant,
  hover,
  loading,
  loadingText = "Loading…",
  type = "button",
  className,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const button = (words: ButtonProps["children"]) => (
    <button
      {...props}
      type={type}
      className={buttonClass({ variant, hover, className })}
      aria-disabled={loading || props["aria-disabled"]}
      data-loading={loading ? "" : undefined}
      onClick={loading ? ignoreClick : onClick}
    >
      {words}
    </button>
  );

  if (loading === undefined) return button(children);

  return (
    <>
      {button(
        <span className="np-button-words">
          <span className="np-button-label">{children}</span>
          <span className="np-button-loading">{loadingText}</span>
        </span>,
      )}
      <span className="np-visually-hidden" role="status">
        {loading ? loadingText : ""}
      </span>
    </>
  );
}
