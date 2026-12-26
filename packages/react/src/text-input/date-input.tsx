"use client";

import { type KeyboardEvent, type MouseEvent, type ReactNode, type ToggleEvent, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IconButton } from "../icon-button/index.ts";
import { CalendarIcon } from "../icons/index.ts";
import { Calendar } from "./calendar.tsx";
import { type Day, readLimits, toDay, todayHere, toText } from "./calendar-days.ts";
import { readLanguage } from "./calendar-language.ts";

export interface DateWords {
  /** The button in the field, and the name of the calendar. */
  open: string;
  previousMonth: string;
  nextMonth: string;
}

export interface DateInputProps {
  words?: Partial<DateWords>;
  disabled?: boolean;
  readOnly?: boolean;
  /** The browser's own input, with or without a box around it. */
  children: ReactNode;
}

const readInput = (input: HTMLInputElement) => ({
  value: toDay(input.value),
  today: todayHere(),
  limits: readLimits(input),
  language: readLanguage(input.closest<HTMLElement>("[lang]")?.lang),
});

/** As if someone typed it. React only notices a value that was set around its own setter. */
function typeInto(input: HTMLInputElement, text: string) {
  if (input.value === text) return;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, text);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

const opensCalendar = ({ key, altKey, ctrlKey, metaKey, shiftKey }: KeyboardEvent) =>
  !ctrlKey && !metaKey && !shiftKey && (altKey ? key === "ArrowDown" : key === " " || key === "F4");

export function DateInput({ words = {}, disabled, readOnly, children }: DateInputProps) {
  const { open = "Choose a date", previousMonth = "Previous month", nextMonth = "Next month" } = words;
  const calendarId = useId();
  const calendar = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const openedFrom = useRef<HTMLElement>(null);
  const [shown, setShown] = useState<ReturnType<typeof readInput> | null>(null);

  const findInput = () => calendar.current!.parentElement!.querySelector("input")!;
  // The styles hide the button where the browser's own calendar is better, such as on a phone.
  const replacesTheBrowsers = ({ target }: MouseEvent | KeyboardEvent) =>
    Boolean(button.current?.getClientRects().length) && target === findInput();

  function beforeToggle({ newState }: ToggleEvent) {
    const focused = document.activeElement;
    if (newState === "open") {
      const input = findInput();
      openedFrom.current = focused === input ? input : button.current;
      flushSync(() => setShown(readInput(input)));
    } else if (calendar.current!.contains(focused)) {
      openedFrom.current?.focus({ preventScroll: true });
    }
  }

  function choose(day: Day) {
    calendar.current!.hidePopover();
    typeInto(findInput(), toText(day));
  }

  function keepFocusInside(event: KeyboardEvent) {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const stops = [...event.currentTarget.querySelectorAll<HTMLElement>('button, [tabindex="0"]')];
    const next = stops.indexOf(document.activeElement as HTMLElement) + (event.shiftKey ? -1 : 1);
    stops.at(next % stops.length)?.focus();
  }

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: it only stops the browser's own calendar
    <span
      className="np-date-input"
      onClick={(event) => {
        if (replacesTheBrowsers(event)) event.preventDefault();
      }}
      onKeyDown={(event) => {
        if (event.defaultPrevented || !opensCalendar(event) || !replacesTheBrowsers(event)) return;
        event.preventDefault();
        calendar.current!.showPopover();
      }}
    >
      {children}
      {!readOnly && (
        <>
          <IconButton
            ref={button}
            variant="text"
            label={open}
            disabled={disabled}
            aria-haspopup="dialog"
            popoverTarget={calendarId}
            className="np-date-input-button"
          >
            <CalendarIcon />
          </IconButton>
          <span
            ref={calendar}
            id={calendarId}
            popover="auto"
            role="dialog"
            aria-modal="true"
            aria-label={open}
            className="np-calendar"
            onBeforeToggle={beforeToggle}
            onToggle={({ newState }) => {
              if (newState === "closed") setShown(null);
            }}
            onKeyDown={keepFocusInside}
          >
            {shown && <Calendar {...shown} previousMonth={previousMonth} nextMonth={nextMonth} onChoose={choose} />}
          </span>
        </>
      )}
    </span>
  );
}
