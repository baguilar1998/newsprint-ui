"use client";

import { useId } from "react";
import { FieldGroup, type FieldGroupProps } from "../field/index.ts";
import { RadioGroupContext } from "./radio-group-context.ts";

export interface RadioGroupProps extends Omit<FieldGroupProps, "defaultValue"> {
  /** The name of the answer in the form's data. Without it, the group makes one. */
  name?: string;
  /** The chosen value, when your own state holds it. */
  value?: string;
  /** The value chosen at the start. */
  defaultValue?: string;
  /** Gets the new value. */
  onValueChange?: (value: string) => void;
}

export function RadioGroup({ name, value, defaultValue, onValueChange, children, ...props }: RadioGroupProps) {
  const ownName = useId();
  const { error, required } = props;

  return (
    <FieldGroup
      role="radiogroup"
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      {...props}
    >
      <RadioGroupContext value={{ name: name ?? ownName, value, defaultValue, required, onValueChange }}>
        {children}
      </RadioGroupContext>
    </FieldGroup>
  );
}
