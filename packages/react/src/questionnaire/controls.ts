import { foundErrorKey } from "../field/field-context.ts";

export type QuestionnaireControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const controlsOf = (question: Element) => [
  ...question.querySelectorAll<QuestionnaireControl>("input, select, textarea"),
];

/** One for each thing that is wrong. All radios of a group are wrong together, so only the first is here. */
export function findMistakes(question: Element): Map<string, QuestionnaireControl> {
  const mistakes = new Map<string, QuestionnaireControl>();
  for (const control of controlsOf(question)) {
    if (!control.checkValidity() && !mistakes.has(foundErrorKey(control))) {
      mistakes.set(foundErrorKey(control), control);
    }
  }
  return mistakes;
}

/** The chosen answer of a first group of radios, or else the first control. Without any, the question itself. */
export function findFirstStop(question: HTMLElement): HTMLElement {
  const controls = controlsOf(question).filter((control) => control.matches(":enabled:not([type=hidden])"));
  const first = controls[0];
  const chosen =
    first?.type === "radio" && controls.find((control) => control.name === first.name && control.matches(":checked"));
  return chosen || first || question;
}
