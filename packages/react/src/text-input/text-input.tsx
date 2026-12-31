"use client";

import type { ComponentProps, MouseEvent } from "react";
import { useFieldControl } from "../field/index.ts";
import { DateInput } from "./date-input.tsx";

export interface TextInputProps extends ComponentProps<"input"> {
  /** A few characters inside the box that are not part of the answer, such as @. */
  before?: string;
  /** For type="date": the button that opens the calendar, and the name of the calendar. */
  calendarText?: string;
  /** For type="date": the name of the arrow to the month before. */
  previousMonthText?: string;
  /** For type="date": the name of the arrow to the month after. */
  nextMonthText?: string;
}

function startTyping(event: MouseEvent<HTMLElement>) {
  event.preventDefault();
  (event.currentTarget.nextElementSibling as HTMLElement).focus();
}

export function TextInput({
  before,
  calendarText,
  previousMonthText,
  nextMonthText,
  className,
  ...props
}: TextInputProps) {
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
    <DateInput
      calendarText={calendarText}
      previousMonthText={previousMonthText}
      nextMonthText={nextMonthText}
      disabled={control.disabled}
      readOnly={control.readOnly}
    >
      {field}
    </DateInput>
  );
}
