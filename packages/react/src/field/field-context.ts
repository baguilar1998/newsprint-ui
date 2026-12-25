"use client";

import { createContext, useContext } from "react";

export interface FieldInfo {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required?: boolean;
}

export const FieldContext = createContext<FieldInfo | null>(null);

export interface ControlProps {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling";
}

/** Adds what ties a control to the Field around it. Use it for your own controls. */
export function useFieldControl<Props extends ControlProps>(props: Props): Props {
  const field = useContext(FieldContext);
  if (!field) return props;
  return {
    ...props,
    id: field.id,
    required: props.required ?? field.required,
    "aria-describedby": [field.describedBy, props["aria-describedby"]].filter(Boolean).join(" ") || undefined,
    "aria-invalid": props["aria-invalid"] ?? (field.invalid || undefined),
  };
}
