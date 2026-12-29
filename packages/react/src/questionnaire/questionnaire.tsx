"use client";

import {
  Children,
  type ComponentProps,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync, useFormStatus } from "react-dom";
import { Button } from "../button/index.ts";
import { FoundErrorsContext, foundErrorKey } from "../field/field-context.ts";
import { findFirstStop, findMistakes, type QuestionnaireControl } from "./controls.ts";

export type { QuestionnaireControl };

export interface QuestionnaireCount {
  /** The question that shows now. The first one is 1. */
  current: number;
  total: number;
}

export interface QuestionnaireProps extends ComponentProps<"form"> {
  /** Takes the place of the questions, such as a thank-you or the outcome of a quiz. Take it away to start again. */
  result?: ReactNode;
  /** The button that goes to the next question. */
  nextText?: string;
  /** The button that goes to the question before. */
  backText?: string;
  /** The button after the last question. */
  sendText?: string;
  /** Takes the place of the words in that button while the form's action runs. */
  sendingText?: string;
  /** The words above a question, such as "Question 2 of 5". */
  countText?: (count: QuestionnaireCount) => string;
  /** Says what is wrong with an answer. Without it, the browser does, in its own language. */
  errorText?: (control: QuestionnaireControl) => string;
}

interface ButtonsProps extends Pick<QuestionnaireProps, "nextText" | "backText" | "sendText" | "sendingText"> {
  isLast: boolean;
  goBack?: () => void;
}

function Buttons({ isLast, goBack, nextText, backText, sendText, sendingText }: ButtonsProps) {
  const { pending } = useFormStatus();
  return (
    <div className="np-questionnaire-buttons">
      <Button
        variant="main"
        type="submit"
        loading={pending}
        loadingText={isLast ? sendingText : ""}
        onClick={(event) => {
          // The second half of a double click would skip a question, or send.
          if (event.detail > 1) event.preventDefault();
        }}
      >
        {isLast ? sendText : nextText}
      </Button>
      {goBack && (
        <Button variant="text" onClick={goBack}>
          {backText}
        </Button>
      )}
    </div>
  );
}

export function Questionnaire({
  result,
  nextText = "Next",
  backText = "Back",
  sendText = "Send",
  sendingText = "Sending…",
  countText = ({ current, total }) => `Question ${current} of ${total}`,
  errorText = (control) => control.validationMessage,
  noValidate,
  className,
  onSubmit,
  onReset,
  onChange,
  onKeyDown,
  children,
  ...props
}: QuestionnaireProps) {
  const countId = useId();
  const top = useRef<HTMLSpanElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<{ key: string; index: number } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [spokenError, setSpokenError] = useState("");
  const keepsAnswers = useRef(false);

  const questions = Children.toArray(children).map((question, index) => ({
    key: (isValidElement(question) && question.key) || String(index),
    question,
  }));
  const total = questions.length;
  const place = questions.findIndex(({ key }) => key === step?.key);
  const index = place >= 0 ? place : Math.max(0, Math.min(step?.index ?? 0, total - 1));
  const hasStarted = step !== null;
  const isLast = !hasStarted || index >= total - 1;
  const hasResult = Boolean(result);
  const hadResult = useRef(hasResult);

  const stepAt = (next: number) => ({ key: questions[next]?.key ?? "", index: next });
  const elements = () => [...top.current!.parentElement!.querySelectorAll<HTMLElement>(":scope > .np-question")];

  function focusOn(element: HTMLElement) {
    element.focus({ preventScroll: true });
    top.current!.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }

  function show(next: number, mistakes = new Map<string, QuestionnaireControl>()) {
    const [wrong] = mistakes.values();
    const found = [...mistakes].map(([key, control]) => [key, errorText(control)] as const);
    flushSync(() => {
      setStep(stepAt(next));
      setErrors(Object.fromEntries(found));
      setSpokenError(wrong && wrong === document.activeElement ? found[0]![1] : "");
    });
    focusOn(wrong ?? findFirstStop(elements()[next]!));
    if (wrong && !wrong.closest("[aria-invalid=true]")) wrong.reportValidity();
  }

  useLayoutEffect(() => {
    if (hasStarted) return;
    const answered = elements().findIndex((element) => element.contains(document.activeElement));
    setStep(stepAt(Math.max(0, answered)));
  });

  useLayoutEffect(() => {
    if (hadResult.current === hasResult) return;
    hadResult.current = hasResult;
    if (hasResult) {
      setStep(stepAt(0));
      setErrors({});
      setSpokenError("");
    }
    const { activeElement } = document;
    if (activeElement !== document.body && !top.current!.parentElement!.contains(activeElement)) return;
    const [first] = elements();
    const next = end.current ?? (first && findFirstStop(first));
    if (next) focusOn(next);
  });

  const submit: QuestionnaireProps["onSubmit"] = (event) => {
    if (!noValidate) {
      const checked = elements().map((element, place) =>
        place === index || (isLast && place < index) ? findMistakes(element) : new Map(),
      );
      const wrong = checked.findIndex(({ size }) => size > 0);
      if (wrong >= 0) {
        event.preventDefault();
        show(wrong, checked[wrong]);
        return;
      }
    }
    if (!isLast) {
      event.preventDefault();
      show(index + 1);
      return;
    }
    onSubmit?.(event);
    keepsAnswers.current = typeof props.action === "function" && !event.defaultPrevented;
  };

  const holdKey = (event: KeyboardEvent<HTMLFormElement>) => {
    onKeyDown?.(event);
    // Enter that is still held down does not run through the questions.
    if (event.key === "Enter" && event.repeat && !(event.target instanceof HTMLTextAreaElement)) event.preventDefault();
  };

  const hasCount = total > 1;

  return (
    <form
      {...props}
      noValidate={hasStarted || noValidate}
      data-started={hasStarted ? "" : undefined}
      className={["np-questionnaire", className].filter(Boolean).join(" ")}
      onSubmit={submit}
      onKeyDown={holdKey}
      onReset={(event) => {
        // React empties a form after its action, also when sending failed.
        if (keepsAnswers.current) event.preventDefault();
        else onReset?.(event);
        keepsAnswers.current = false;
      }}
      onChange={(event) => {
        onChange?.(event);
        const control = event.target as unknown as QuestionnaireControl;
        const key = foundErrorKey(control);
        if (!errors[key] || !control.validity.valid) return;
        const { [key]: _, ...others } = errors;
        setErrors(others);
        setSpokenError("");
      }}
    >
      <span ref={top} className="np-questionnaire-top" />
      {hasResult ? (
        <div ref={end} tabIndex={-1} className="np-questionnaire-result">
          {result}
        </div>
      ) : (
        <>
          {hasCount && (
            <div className="np-questionnaire-count">
              <span id={countId} dir="auto">
                {countText({ current: index + 1, total })}
              </span>
              <span
                aria-hidden="true"
                className="np-questionnaire-line"
                style={{ inlineSize: `${((index + 1) / total) * 100}%` }}
              />
            </div>
          )}
          <FoundErrorsContext value={errors}>
            {questions.map(({ key, question }, place) => (
              // biome-ignore lint/a11y/useSemanticElements: the question inside is often a fieldset already
              <div
                key={key}
                role="group"
                aria-labelledby={hasStarted && hasCount ? countId : undefined}
                tabIndex={-1}
                hidden={hasStarted && place !== index}
                className="np-question"
              >
                {question}
              </div>
            ))}
          </FoundErrorsContext>
          <span role="alert" className="np-visually-hidden">
            {spokenError}
          </span>
          <Buttons
            isLast={isLast}
            goBack={hasStarted && index > 0 ? () => show(index - 1) : undefined}
            {...{ nextText, backText, sendText, sendingText }}
          />
        </>
      )}
    </form>
  );
}
