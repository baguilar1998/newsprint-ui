"use client";

import { type ComponentProps, useContext, useId } from "react";
import { FieldContext, FoundErrorsContext } from "./field-context.ts";
import { describe, FieldError, type FieldWords, Hint, LabelWords, labelClass } from "./field-parts.tsx";

export interface FieldProps extends FieldWords, ComponentProps<"div"> {
  /** The id for the control inside. Without it, the field makes one. */
  controlId?: string;
}

export function Field({
  label,
  hint,
  error: ownError,
  required,
  requiredText,
  hideLabel,
  controlId,
  className,
  children,
  ...props
}: FieldProps) {
  const ownId = useId();
  const id = controlId ?? ownId;
  const found = useContext(FoundErrorsContext)[id];
  const error = ownError || found;

  return (
    <div {...props} className={["np-field", className].filter(Boolean).join(" ")}>
      <label htmlFor={id} className={labelClass(hideLabel)}>
        <LabelWords label={label} required={required} requiredText={requiredText} />
      </label>
      <Hint id={id}>{hint}</Hint>
      <FieldContext value={{ id, describedBy: describe(id, { hint, error }), invalid: Boolean(error), required }}>
        {children}
      </FieldContext>
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}
