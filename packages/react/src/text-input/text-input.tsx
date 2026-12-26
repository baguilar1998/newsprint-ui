"use client";

import type { ComponentProps, MouseEvent } from "react";
import { useFieldControl } from "../field/index.ts";
import { DateInput, type DateWords } from "./date-input.tsx";

export interface TextInputProps extends ComponentProps<"input"> {
  /** A few characters inside the box that are not part of the answer, such as @. */
  before?: string;
  /** The words of the calendar, for type="date": open, previousMonth and nextMonth. */
  dateWords?: Partial<DateWords>;
}

function startTyping(event: MouseEvent<HTMLElement>) {
  event.preventDefault();
  (event.currentTarget.nextElementSibling as HTMLElement).focus();
}

export function TextInput({ before, dateWords, className, ...props }: TextInputProps) {
  const control = useFieldControl(props);
  const classes = [before ? "np-text-input" : "np-input", className];
  const input = <input type="text" {...control} className={classes.filter(Boolean).join(" ")} />;
  const field = before ? (
    <span className="np-input np-text-input-box">
      <span aria-hidden="true" className="np-text-input-before" onMouseDown={startTyping}>
        {before}
      </span>
      {input}
    </span>
  ) : (
    input
  );

  if (control.type !== "date") return field;
  return (
    <DateInput words={dateWords} disabled={control.disabled} readOnly={control.readOnly}>
      {field}
    </DateInput>
  );
}
