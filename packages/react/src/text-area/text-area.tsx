"use client";

import type { ComponentProps } from "react";
import { useFieldControl } from "../field/index.ts";

export type TextAreaProps = ComponentProps<"textarea">;

export function TextArea({ rows = 4, className, ...props }: TextAreaProps) {
  return (
    <textarea
      rows={rows}
      {...useFieldControl(props)}
      className={["np-input", "np-text-area", className].filter(Boolean).join(" ")}
    />
  );
}
