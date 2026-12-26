import type { Day } from "./calendar-days.ts";

export interface CalendarLanguage {
  /** 1 for Monday to 7 for Sunday. */
  firstWeekday: number;
  number: (day: Day) => string;
  weekday: (day: Day, length: "narrow" | "long") => string;
  month: (day: Day) => string;
  fullDate: (day: Day) => string;
}

interface WeekInfo {
  firstDay: number;
}

type LocaleWithWeek = Intl.Locale & { getWeekInfo?: () => WeekInfo; weekInfo?: WeekInfo };

function findLocale(lang?: string): LocaleWithWeek {
  try {
    return new Intl.Locale(lang || navigator.language);
  } catch {
    return new Intl.Locale(navigator.language);
  }
}

export function readLanguage(lang?: string): CalendarLanguage {
  const locale = findLocale(lang);
  const write = (options: Intl.DateTimeFormatOptions) => {
    const format = new Intl.DateTimeFormat(locale, { ...options, calendar: "gregory", timeZone: "UTC" });
    return (day: Day) => format.format(day * 86_400_000);
  };
  const weekdays = { narrow: write({ weekday: "narrow" }), long: write({ weekday: "long" }) };
  const digits = new Intl.NumberFormat(locale);

  return {
    firstWeekday: (locale.getWeekInfo?.() ?? locale.weekInfo)?.firstDay ?? 1,
    number: (day) => digits.format(new Date(day * 86_400_000).getUTCDate()),
    weekday: (day, length) => weekdays[length](day),
    month: write({ month: "long", year: "numeric" }),
    fullDate: write({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}
