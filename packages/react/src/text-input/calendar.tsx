import { type KeyboardEvent, useId, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { headingClass } from "../heading/index.ts";
import { IconButton } from "../icon-button/index.ts";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons/index.ts";
import {
  addMonths,
  clampDay,
  type Day,
  isAllowed,
  type Limits,
  monthOf,
  nearestAllowed,
  placeInWeek,
  weeksOf,
} from "./calendar-days.ts";
import type { CalendarLanguage } from "./calendar-language.ts";

export interface CalendarProps {
  value?: Day;
  today: Day;
  limits: Limits;
  language: CalendarLanguage;
  previousMonth: string;
  nextMonth: string;
  onChoose: (day: Day) => void;
}

const findCurrent = (grid: HTMLElement) => grid.querySelector<HTMLElement>('[tabindex="0"]')!;

export function Calendar({ value, today, limits, language, previousMonth, nextMonth, onChoose }: CalendarProps) {
  const headingId = useId();
  const grid = useRef<HTMLTableElement>(null);
  const [current, setCurrent] = useState(() =>
    value === undefined ? nearestAllowed(today, limits) : clampDay(value, limits),
  );
  const month = monthOf(current);
  const pages = {
    min: limits.min === undefined ? undefined : monthOf(limits.min).first,
    max: limits.max === undefined ? undefined : monthOf(limits.max).last,
  };
  const isInMonth = (day: Day) => day >= month.first && day <= month.last;
  const weeks = weeksOf(current, language.firstWeekday);
  const weekStart = current - placeInWeek(current, language.firstWeekday);

  // The browser starts here when the calendar opens. React leaves the attribute out.
  useLayoutEffect(() => findCurrent(grid.current!).setAttribute("autofocus", ""), []);

  function moveTo(day: Day) {
    flushSync(() => setCurrent(clampDay(day, pages)));
    findCurrent(grid.current!).focus();
  }

  function pressKey(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const months = event.shiftKey ? 12 : 1;
    const places: Record<string, Day> = {
      ArrowLeft: current - forward,
      ArrowRight: current + forward,
      ArrowUp: current - 7,
      ArrowDown: current + 7,
      Home: weekStart,
      End: weekStart + 6,
      PageUp: addMonths(current, -months),
      PageDown: addMonths(current, months),
    };
    const place = places[event.key];
    if (place !== undefined) moveTo(place);
    else if (event.key !== "Enter" && event.key !== " ") return;
    // A key that is still held down from opening the calendar does not choose a day.
    else if (!event.repeat && isAllowed(current, limits)) onChoose(current);
    event.preventDefault();
  }

  const arrows = [
    { label: previousMonth, Icon: ArrowLeftIcon, months: -1, isEnd: clampDay(month.first - 1, pages) === month.first },
    { label: nextMonth, Icon: ArrowRightIcon, months: 1, isEnd: clampDay(month.last + 1, pages) === month.last },
  ];

  return (
    <>
      <div className="np-calendar-top">
        <h2
          id={headingId}
          aria-live="polite"
          className={headingClass({ size: "large", className: "np-calendar-month" })}
        >
          {language.month(current)}
        </h2>
        <div className="np-calendar-arrows">
          {arrows.map(({ label, Icon, months, isEnd }) => (
            <IconButton
              key={months}
              variant="text"
              label={label}
              className="np-calendar-arrow"
              aria-disabled={isEnd || undefined}
              onClick={() => !isEnd && setCurrent(clampDay(addMonths(current, months), pages))}
            >
              <Icon />
            </IconButton>
          ))}
        </div>
      </div>
      <table
        ref={grid}
        // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: arrow keys move through a grid
        role="grid"
        aria-labelledby={headingId}
        className="np-calendar-days"
        onKeyDown={pressKey}
      >
        <thead>
          <tr>
            {weeks[0]!.map((day) => (
              <th key={day} scope="col">
                <span aria-hidden="true">{language.weekday(day, "narrow")}</span>
                <span className="np-visually-hidden">{language.weekday(day, "long")}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]} aria-hidden={!week.some(isInMonth) || undefined}>
              {week.map((day) =>
                !isInMonth(day) ? (
                  <td key={day} />
                ) : (
                  // biome-ignore lint/a11y/useKeyWithClickEvents: the grid around it listens to the keys
                  <td
                    key={day}
                    // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: a cell of a grid can be chosen
                    role="gridcell"
                    tabIndex={day === current ? 0 : -1}
                    aria-label={language.fullDate(day)}
                    aria-selected={day === value || undefined}
                    aria-current={day === today ? "date" : undefined}
                    aria-disabled={!isAllowed(day, limits) || undefined}
                    className="np-calendar-day"
                    onClick={() => (isAllowed(day, limits) ? onChoose(day) : moveTo(day))}
                  >
                    <span>{language.number(day)}</span>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
