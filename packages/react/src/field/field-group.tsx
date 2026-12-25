"use client";

import { type ComponentProps, useId } from "react";
import { FieldContext } from "./field-context.ts";
import { describe, FieldError, type FieldWords, Hint, LabelWords, labelClass } from "./field-parts.tsx";

export interface FieldGroupProps extends FieldWords, ComponentProps<"fieldset"> {}

export function FieldGroup({
  label,
  hint,
  error,
  required,
  requiredText,
  hideLabel,
  className,
  children,
  ...props
}: FieldGroupProps) {
  const ownId = useId();
  const id = props.id ?? ownId;
  const describedBy = [describe(id, { hint, error }), props["aria-describedby"]].filter(Boolean).join(" ") || undefined;

  return (
    <fieldset
      {...props}
      aria-describedby={describedBy}
      className={["np-field-group", className].filter(Boolean).join(" ")}
    >
      <legend className={labelClass(hideLabel)}>
        <LabelWords
          label={label}
          required={required}
          requiredText={requiredText}
          readRequired={!props["aria-required"]}
        />
      </legend>
      <Hint id={id}>{hint}</Hint>
      <FieldContext value={null}>
        <div className="np-field-group-controls">{children}</div>
      </FieldContext>
      <FieldError id={id}>{error}</FieldError>
    </fieldset>
  );
}
