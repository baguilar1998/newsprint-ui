"use client";

import { type ComponentProps, useContext } from "react";
import { Choice } from "../checkbox/choice.tsx";
import type { FieldWords } from "../field/field-parts.tsx";
import { RadioGroupContext } from "./radio-group-context.ts";

export interface RadioProps extends Pick<FieldWords, "hint">, Omit<ComponentProps<"input">, "type" | "value"> {
  /** What the form sends when this one is chosen. */
  value: string;
}

export function Radio({ value, className, onChange, ...props }: RadioProps) {
  const group = useContext(RadioGroupContext);
  const chosen =
    group?.value === undefined ? { defaultChecked: group?.defaultValue === value } : { checked: group.value === value };

  return (
    <Choice
      name={group?.name}
      required={group?.required}
      {...(group && chosen)}
      {...props}
      type="radio"
      value={value}
      onChange={(event) => {
        onChange?.(event);
        group?.onValueChange?.(value);
      }}
      className={["np-radio", className].filter(Boolean).join(" ")}
    />
  );
}
