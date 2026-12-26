import { expect, test } from "vitest";
import { findPageRange } from "./page-range.ts";

function write(current: number, total: number, space: "wide" | "narrow") {
  const places = findPageRange(current, total)?.places ?? [];
  return places
    .filter(({ only }) => !only || only === space)
    .map(({ page }) => page ?? "…")
    .join(" ");
}

const eachPage = (total: number) => Array.from({ length: total }, (_, index) => index + 1);
const totals = eachPage(24);

test.each([
  [1, "1 2 3 4 5 … 10", "1 2 3 … 10"],
  [2, "1 2 3 4 5 … 10", "1 2 3 … 10"],
  [3, "1 2 3 4 5 … 10", "1 2 3 … 10"],
  [4, "1 2 3 4 5 … 10", "1 … 4 … 10"],
  [5, "1 … 4 5 6 … 10", "1 … 5 … 10"],
  [6, "1 … 5 6 7 … 10", "1 … 6 … 10"],
  [7, "1 … 6 7 8 9 10", "1 … 7 … 10"],
  [8, "1 … 6 7 8 9 10", "1 … 8 9 10"],
  [9, "1 … 6 7 8 9 10", "1 … 8 9 10"],
  [10, "1 … 6 7 8 9 10", "1 … 8 9 10"],
])("page %i of 10", (current, wide, narrow) => {
  expect(write(current, 10, "wide")).toBe(wide);
  expect(write(current, 10, "narrow")).toBe(narrow);
});

test("up to 7 pages, a wide list shows all of them", () => {
  for (const total of [2, 3, 4, 5, 6, 7]) {
    for (const current of eachPage(total)) expect(write(current, total, "wide")).toBe(eachPage(total).join(" "));
  }
});

test("up to 4 pages, a narrow list shows all of them, and a fifth page makes one hide", () => {
  for (const total of [2, 3, 4]) {
    for (const current of eachPage(total)) expect(write(current, total, "narrow")).toBe(eachPage(total).join(" "));
  }
  expect(eachPage(5).map((current) => write(current, 5, "narrow"))).toEqual([
    "1 2 3 … 5",
    "1 2 3 … 5",
    "1 2 3 … 5",
    "1 … 3 4 5",
    "1 … 3 4 5",
  ]);
});

test("the number of places never changes from page to page, so the arrows stay where they are", () => {
  for (const total of totals.filter((total) => total > 7)) {
    for (const current of eachPage(total)) {
      expect(write(current, total, "wide").split(" ")).toHaveLength(7);
      expect(write(current, total, "narrow").split(" ")).toHaveLength(5);
    }
  }
});

test("the first page, the last page, this page and a wide list's neighbours always show, in order", () => {
  for (const total of totals.slice(1)) {
    for (const current of eachPage(total)) {
      for (const space of ["wide", "narrow"] as const) {
        const pages = write(current, total, space)
          .split(" ")
          .filter((place) => place !== "…")
          .map(Number);
        const near = space === "wide" ? [current - 1, current, current + 1] : [current];
        expect(pages).toEqual(expect.arrayContaining([1, total, ...near.filter((page) => page >= 1 && page <= total)]));
        expect(pages).toEqual([...new Set(pages)].sort((a, b) => a - b));
      }
    }
  }
});

test("a gap stands for two pages or more, and there is a gap wherever pages are missing", () => {
  for (const total of totals.slice(1)) {
    for (const current of eachPage(total)) {
      for (const space of ["wide", "narrow"] as const) {
        const places = write(current, total, space).split(" ");
        for (const [index, place] of places.entries()) {
          if (index === 0) continue;
          if (place === "…") {
            const hidden = Number(places[index + 1]) - Number(places[index - 1]) - 1;
            expect(hidden).toBeGreaterThanOrEqual(space === "narrow" && total === 5 ? 1 : 2);
          } else if (places[index - 1] !== "…") expect(Number(place)).toBe(Number(places[index - 1]) + 1);
        }
      }
    }
  }
});

test("every place has its own key", () => {
  for (const total of totals.slice(1)) {
    for (const current of eachPage(total)) {
      const keys = findPageRange(current, total)!.places.map(({ key }) => key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  }
});

test("one page or none is no range", () => {
  for (const total of [1, 0, -3, 1.9, Number.NaN, Number.POSITIVE_INFINITY]) expect(findPageRange(1, total)).toBeNull();
});

test("a page that does not exist becomes the nearest one that does", () => {
  expect(findPageRange(0, 10)?.current).toBe(1);
  expect(findPageRange(-4, 10)?.current).toBe(1);
  expect(findPageRange(Number.NaN, 10)?.current).toBe(1);
  expect(findPageRange(11, 10)?.current).toBe(10);
  expect(findPageRange(Number.POSITIVE_INFINITY, 10)?.current).toBe(10);
});

test("parts of a page are cut off", () => {
  expect(findPageRange(4.9, 10.7)).toEqual(findPageRange(4, 10));
});

test("a huge number of pages is no more work than ten", () => {
  const range = findPageRange(5e14, 1e15)!;
  expect(range.places).toHaveLength(7);
  expect(write(5e14, 1e15, "wide")).toBe("1 … 499999999999999 500000000000000 500000000000001 … 1000000000000000");
});
