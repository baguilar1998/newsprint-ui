import type { ComponentProps } from "react";
import { type FieldWords, LabelWords } from "../field/field-parts.tsx";
import { Choice } from "./choice.tsx";

export interface CheckboxProps
  extends Pick<FieldWords, "hint" | "error" | "required" | "requiredText">,
    Omit<ComponentProps<"input">, "type" | "required"> {}

export function Checkbox({ required, requiredText, children, ...props }: CheckboxProps) {
  return (
    <Choice {...props} type="checkbox" required={required}>
      <LabelWords label={children} required={required} requiredText={requiredText} />
    </Choice>
  );
}
