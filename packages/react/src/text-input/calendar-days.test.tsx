import { describe, expect, test } from "vitest";
import {
  addMonths,
  type Day,
  firstDayEver,
  isAllowed,
  type Limits,
  lastDayEver,
  monthOf,
  nearestAllowed,
  placeInWeek,
  readLimits,
  toDay,
  todayHere,
  toText,
  weeksOf,
} from "./calendar-days.ts";

const day = (text: string) => toDay(text)!;
const limits = (changes: Partial<Record<"min" | "max" | "step" | "defaultValue", string>>): Limits =>
  readLimits({ min: "", max: "", step: "", defaultValue: "", ...changes });

test.each(["1970-01-01", "2026-12-18", "2024-02-29", "0001-01-01", "0099-12-31", "12026-07-04", "275760-09-13"])(
  "%s is read and written back",
  (text) => {
    expect(toText(day(text))).toBe(text);
  },
);

test.each(["", "2026-2-3", "2026-02-30", "2025-02-29", "2026-13-01", "0000-12-31", "18.12.2026", "275760-09-14"])(
  "“%s” is no day",
  (text) => {
    expect(toDay(text)).toBeUndefined();
  },
);

test("the first and the last day are those of the browser's own input", () => {
  expect([toText(firstDayEver), toText(lastDayEver)]).toEqual(["0001-01-01", "275760-09-13"]);
});

test("each day is one more than the day before, also where clocks change", () => {
  expect(day("2026-03-30") - day("2026-03-28")).toBe(2);
  expect(day("2024-03-01") - day("2024-02-28")).toBe(2);
  expect(day("1900-03-01") - day("1900-02-28")).toBe(1);
});

test("today is the reader's day, not the one in London", () => {
  expect(toText(todayHere(new Date(2026, 11, 26, 0, 1)))).toBe("2026-12-26");
  expect(toText(todayHere(new Date(2026, 11, 26, 23, 59)))).toBe("2026-12-26");
});

test.each([
  ["2026-01-31", 1, "2026-02-28"],
  ["2024-01-31", 1, "2024-02-29"],
  ["2024-02-29", 12, "2025-02-28"],
  ["2026-01-15", -1, "2025-12-15"],
  ["2026-03-31", -1, "2026-02-28"],
  ["0100-01-01", -1, "0099-12-01"],
])("from %s, %i months on is %s", (from, months, to) => {
  expect(toText(addMonths(day(from), months))).toBe(to);
});

test("the week starts where the language says", () => {
  const friday = day("2026-12-18");
  expect([1, 7, 6].map((first) => placeInWeek(friday, first))).toEqual([4, 5, 6]);
  expect(placeInWeek(day("0001-01-01"), 1)).toBe(0);
});

test.each(["2026-02-10", "2026-12-18", "2026-08-31", "0001-01-01"])("the month of %s has six weeks", (text) => {
  const weeks = weeksOf(day(text), 1);
  expect(weeks.map((week) => week.length)).toEqual([7, 7, 7, 7, 7, 7]);
  const { first, last } = monthOf(day(text));
  expect(weeks[0]).toContain(first);
  expect(weeks.flat()).toContain(last);
});

describe("what can be chosen", () => {
  const allowed = (changes: Parameters<typeof limits>[0], from: string, count: number) =>
    Array.from({ length: count }, (_, index) => day(from) + index)
      .filter((each) => isAllowed(each, limits(changes)))
      .map(toText);

  test("min and max are both in", () => {
    expect(allowed({ min: "2026-12-04", max: "2026-12-06" }, "2026-12-01", 10)).toEqual([
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
    ]);
  });

  test("steps count from min, else from the first value, else from 1970", () => {
    expect(allowed({ step: "7", min: "2026-12-04" }, "2026-12-01", 14)).toEqual(["2026-12-04", "2026-12-11"]);
    expect(allowed({ step: "7", defaultValue: "2026-12-18" }, "2026-12-01", 14)).toEqual(["2026-12-04", "2026-12-11"]);
    expect(allowed({ step: "7" }, "1970-01-01", 14)).toEqual(["1970-01-01", "1970-01-08"]);
    expect(allowed({ step: "7" }, "1969-12-20", 7)).toEqual(["1969-12-25"]);
  });

  test.each(["any", "", "0", "-3", "often"])("with step “%s”, every day is", (step) => {
    expect(allowed({ step }, "2026-12-01", 5)).toHaveLength(5);
  });

  test("the rules are the browser's own", () => {
    const input = document.createElement("input");
    input.type = "date";
    for (const [min, max, step, value] of [
      ["2026-12-04", "2027-01-10", "3", ""],
      ["", "2026-12-20", "7", "2026-12-18"],
      ["", "", "5", ""],
      ["2026-12-10", "", "any", ""],
      ["2026-12-10", "2026-12-01", "", ""],
    ] as const) {
      Object.assign(input, { min, max, step, defaultValue: value });
      const ours = readLimits(input);
      for (let each: Day = day("2026-11-20"); each < day("2027-01-20"); each++) {
        input.value = toText(each);
        const { rangeUnderflow, rangeOverflow, stepMismatch } = input.validity;
        const name = `${toText(each)} with ${min} ${max} ${step} ${value}`;
        expect(isAllowed(each, ours), name).toBe(!rangeUnderflow && !rangeOverflow && !stepMismatch);
      }
    }
  });

  test.each([
    ["2026-12-26", {}, "2026-12-26"],
    ["2026-12-26", { min: "2027-01-05" }, "2027-01-05"],
    ["2026-12-26", { max: "2026-12-01" }, "2026-12-01"],
    ["2026-12-26", { min: "2026-12-04", step: "7" }, "2026-12-25"],
    ["2026-12-26", { min: "2026-12-04", max: "2026-12-24", step: "7" }, "2026-12-18"],
    ["2026-12-01", { min: "2026-12-04", step: "7" }, "2026-12-04"],
  ])("closest to %s with %o is %s", (from, changes, closest) => {
    expect(toText(nearestAllowed(day(from), limits(changes)))).toBe(closest);
  });

  test("when nothing can be chosen, there is still a place to start", () => {
    expect(nearestAllowed(day("2026-12-26"), limits({ min: "2027-01-05", max: "2026-01-01" }))).toBeTypeOf("number");
  });
});
