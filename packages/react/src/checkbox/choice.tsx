"use client";

import { type ComponentProps, type ReactNode, useContext, useId } from "react";
import { FoundErrorsContext } from "../field/field-context.ts";
import { describe, FieldError, Hint } from "../field/field-parts.tsx";
import { CheckIcon } from "../icons/index.ts";

export interface ChoiceProps extends ComponentProps<"input"> {
  hint?: ReactNode;
  error?: ReactNode;
}

export function Choice({ hint, error: ownError, className, children, ...props }: ChoiceProps) {
  const ownId = useId();
  const id = props.id ?? ownId;
  const found = useContext(FoundErrorsContext)[id];
  const error = ownError || found;
  const describedBy = [describe(id, { hint, error }), props["aria-describedby"]].filter(Boolean).join(" ") || undefined;

  return (
    <div className="np-choice">
      <label htmlFor={id} className="np-choice-label">
        <span className="np-choice-box">
          <input
            aria-invalid={error ? true : undefined}
            {...props}
            id={id}
            aria-describedby={describedBy}
            className={["np-choice-input", className].filter(Boolean).join(" ")}
          />
          {props.type === "checkbox" && <CheckIcon className="np-choice-tick" />}
        </span>
        <span className="np-choice-words">{children}</span>
      </label>
      <Hint id={id}>{hint}</Hint>
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}
