/** A day is a whole number: the days since 1 January 1970. No time zone can move it. */
export type Day = number;

export interface Limits {
  min?: Day;
  max?: Day;
  /** Only every so many days, counted from `base`. */
  step: number;
  base: Day;
}

const oneDay = 86_400_000;

const asDate = (day: Day) => new Date(day * oneDay);

function dayOf(year: number, month: number, date: number): Day {
  // Date.UTC reads the years 0 to 99 as 1900 to 1999.
  return new Date(0).setUTCFullYear(year, month, date) / oneDay;
}

export const firstDayEver = dayOf(1, 0, 1);
export const lastDayEver = dayOf(275760, 8, 13);

export function toText(day: Day): string {
  const date = asDate(day);
  const two = (part: number) => String(part).padStart(2, "0");
  return `${String(date.getUTCFullYear()).padStart(4, "0")}-${two(date.getUTCMonth() + 1)}-${two(date.getUTCDate())}`;
}

/** Reads "2026-12-18". Anything else, such as 30 February, is no day. */
export function toDay(text: string): Day | undefined {
  const [, year, month, date] = /^(\d{4,6})-(\d\d)-(\d\d)$/.exec(text) ?? [];
  const day = dayOf(Number(year), Number(month) - 1, Number(date));
  return day >= firstDayEver && day <= lastDayEver && toText(day) === text ? day : undefined;
}

export function todayHere(now = new Date()): Day {
  return dayOf(now.getFullYear(), now.getMonth(), now.getDate());
}

/** The same date in another month, or that month's last day if it is shorter. */
export function addMonths(day: Day, months: number): Day {
  const date = asDate(day);
  const [year, month] = [date.getUTCFullYear(), date.getUTCMonth() + months];
  return Math.min(dayOf(year, month, date.getUTCDate()), dayOf(year, month + 1, 0));
}

export function monthOf(day: Day): { first: Day; last: Day } {
  const date = asDate(day);
  const [year, month] = [date.getUTCFullYear(), date.getUTCMonth()];
  return { first: dayOf(year, month, 1), last: dayOf(year, month + 1, 0) };
}

/** From 0 on the first day of the week to 6. `firstWeekday` is 1 for Monday and 7 for Sunday, as in Intl. */
export function placeInWeek(day: Day, firstWeekday: number): number {
  return (((day + 4 - firstWeekday) % 7) + 7) % 7;
}

/** Always six weeks, so that every month is equally high. The days before and after the month are there too. */
export function weeksOf(day: Day, firstWeekday: number): Day[][] {
  const { first } = monthOf(day);
  const start = first - placeInWeek(first, firstWeekday);
  return Array.from({ length: 6 }, (_, week) => Array.from({ length: 7 }, (_, place) => start + week * 7 + place));
}

export function isAllowed(day: Day, { min = firstDayEver, max = lastDayEver, step, base }: Limits): boolean {
  return day >= min && day <= max && (day - base) % step === 0;
}

export function clampDay(day: Day, { min = firstDayEver, max = lastDayEver }: Pick<Limits, "min" | "max">): Day {
  return Math.max(min, Math.min(max, day));
}

/** The day itself if it can be chosen, or else the closest one that can. */
export function nearestAllowed(day: Day, limits: Limits): Day {
  const inside = clampDay(day, limits);
  const { step, base } = limits;
  const before = base + Math.floor((inside - base) / step) * step;
  const [closest, other] = inside - before <= step / 2 ? [before, before + step] : [before + step, before];
  return [closest, other].find((each) => isAllowed(each!, limits)) ?? inside;
}

/** The same rules as the browser's own check of the input. */
export function readLimits({
  min,
  max,
  step,
  defaultValue,
}: Pick<HTMLInputElement, "min" | "max" | "step" | "defaultValue">): Limits {
  const [first, last] = [toDay(min), toDay(max)];
  const days = Math.round(Number(step));
  return { min: first, max: last, step: days > 0 ? days : 1, base: first ?? toDay(defaultValue) ?? 0 };
}
