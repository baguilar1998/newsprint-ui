"use client";

import { type KeyboardEvent, type MouseEvent, type ReactNode, type ToggleEvent, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IconButton } from "../icon-button/index.ts";
import { CalendarIcon } from "../icons/index.ts";
import { Calendar } from "./calendar.tsx";
import { type Day, readLimits, toDay, todayHere, toText } from "./calendar-days.ts";
import { readLanguage } from "./calendar-language.ts";
import { typeInto } from "./type-into.ts";

export interface DateInputProps {
  calendarText?: string;
  previousMonthText?: string;
  nextMonthText?: string;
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

const opensCalendar = ({ key, altKey, ctrlKey, metaKey, shiftKey }: KeyboardEvent) =>
  !ctrlKey && !metaKey && !shiftKey && (altKey ? key === "ArrowDown" : key === " " || key === "F4");

export function DateInput({
  calendarText = "Choose a date",
  previousMonthText = "Previous month",
  nextMonthText = "Next month",
  disabled,
  readOnly,
  children,
}: DateInputProps) {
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
            label={calendarText}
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
            aria-label={calendarText}
            className="np-calendar"
            onBeforeToggle={beforeToggle}
            onToggle={({ newState }) => {
              if (newState === "closed") setShown(null);
            }}
            onKeyDown={keepFocusInside}
          >
            {shown && (
              <Calendar {...shown} previousMonth={previousMonthText} nextMonth={nextMonthText} onChoose={choose} />
            )}
          </span>
        </>
      )}
    </span>
  );
}
