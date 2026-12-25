"use client";

import type { ComponentProps, MouseEvent } from "react";
import { useFieldControl } from "../field/index.ts";

export interface TextInputProps extends ComponentProps<"input"> {
  /** A few characters inside the box that are not part of the answer, such as @. */
  before?: string;
}

function startTyping(event: MouseEvent<HTMLElement>) {
  event.preventDefault();
  (event.currentTarget.nextElementSibling as HTMLElement).focus();
}

export function TextInput({ before, className, ...props }: TextInputProps) {
  const control = useFieldControl(props);
  if (!before) return <input type="text" {...control} className={["np-input", className].filter(Boolean).join(" ")} />;

  return (
    <span className="np-input np-text-input-box">
      <span aria-hidden="true" className="np-text-input-before" onMouseDown={startTyping}>
        {before}
      </span>
      <input type="text" {...control} className={["np-text-input", className].filter(Boolean).join(" ")} />
    </span>
  );
}
