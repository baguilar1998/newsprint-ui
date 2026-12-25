import type { ReactNode } from "react";
import { Notice } from "../notice/index.ts";

export interface FieldWords {
  /** What to fill in. */
  label: ReactNode;
  /** Help that is always there, such as the format. */
  hint?: ReactNode;
  /** What is wrong and how to fix it. Leave it out when nothing is wrong. */
  error?: ReactNode;
  /** Shows a word beside the label, and tells browsers and screen readers. */
  required?: boolean;
  /** The word beside the label of a required field. */
  requiredText?: string;
  /** Hides the label from view, but not from screen readers. */
  hideLabel?: boolean;
}

export const describe = (id: string, { hint, error }: Pick<FieldWords, "hint" | "error">) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;

export const labelClass = (hideLabel?: boolean) => (hideLabel ? "np-visually-hidden" : "np-field-label");

interface LabelWordsProps extends FieldWords {
  /** A fieldset has no required state of its own, so there the word itself is read out. */
  readRequired?: boolean;
}

export function LabelWords({ label, required, requiredText = "Required", readRequired }: LabelWordsProps) {
  return (
    <>
      {label}
      {required && (
        <span aria-hidden={!readRequired} className="np-field-required">
          {`\u00a0 ${requiredText}`}
        </span>
      )}
    </>
  );
}

export function Hint({ id, children }: { id: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <div id={`${id}-hint`} className="np-field-hint">
      {children}
    </div>
  );
}

const partOfTheField = { role: undefined, iconText: "" };

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <Notice id={`${id}-error`} variant="error" size="small" {...partOfTheField}>
      {children}
    </Notice>
  );
}
