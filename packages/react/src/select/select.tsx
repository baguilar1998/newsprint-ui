"use client";

import type { ComponentProps } from "react";
import { useFieldControl } from "../field/index.ts";
import { ChevronDownIcon } from "../icons/index.ts";

export type SelectVariant = "box" | "text";

export interface SelectProps extends ComponentProps<"select"> {
  /** Use text for a small choice beside a list, such as its order. It has no box. */
  variant?: SelectVariant;
}

export function Select({ variant = "box", className, ...props }: SelectProps) {
  const classes = ["np-input", "np-select", variant === "text" && "np-select-text", className];
  return (
    <span className="np-select-box">
      <select {...useFieldControl(props)} className={classes.filter(Boolean).join(" ")} />
      {!props.multiple && <ChevronDownIcon className="np-select-icon" />}
    </span>
  );
}
