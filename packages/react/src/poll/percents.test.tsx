import { expect, test } from "vitest";
import { numbersIn, roundPercents } from "./percents.ts";

const sum = (numbers: number[]) => numbers.reduce((a, b) => a + b, 0);

test.each([
  [
    [812, 301, 91],
    [67, 25, 8],
  ],
  [
    [1010, 990],
    [51, 49],
  ],
  [
    [1, 1],
    [50, 50],
  ],
  [
    [5, 0],
    [100, 0],
  ],
  [
    [2, 1],
    [67, 33],
  ],
  [[], []],
  [
    [0, 0],
    [0, 0],
  ],
])("%j votes are %j percent", (votes, percents) => {
  expect(roundPercents(votes)).toEqual(percents);
});

test.each([
  [
    [1, 1, 1],
    [33, 33, 33],
  ],
  [
    [67, 67, 66],
    [34, 34, 33],
  ],
  [
    [1, 1, 1, 1, 1, 1],
    [17, 17, 17, 17, 17, 17],
  ],
])("a tie stays a tie: %j votes are %j percent", (votes, percents) => {
  expect(roundPercents(votes)).toEqual(percents);
});

test("without a tie they add up to 100, are never more than 1 off, and keep their order", () => {
  for (let seed = 1; seed < 3000; seed++) {
    const votes = Array.from({ length: 2 + (seed % 6) }, (_, index) => (seed * 7919 * (index + 3) ** 3) % 1009);
    if (new Set(votes).size < votes.length) continue;
    const percents = roundPercents(votes);
    expect(sum(percents)).toBe(100);
    const inOrder = votes.map((_, index) => index).sort((a, b) => votes[a]! - votes[b]!);
    expect(inOrder.map((index) => percents[index])).toEqual([...percents].sort((a, b) => a - b));
    for (const [index, count] of votes.entries()) {
      expect(Math.abs(percents[index]! - (count * 100) / sum(votes))).toBeLessThan(1);
    }
  }
});

test("a few votes are never written as nothing, nor almost all as all", () => {
  const { percent } = numbersIn();
  expect(percent(0, 3, 9000)).toBe("<1%");
  expect(percent(0, 0, 9000)).toBe("0%");
  expect(percent(100, 8997, 9000)).toBe(">99%");
  expect(percent(100, 9000, 9000)).toBe("100%");
});

test("numbers follow the language, and an unknown one gets English", () => {
  expect(numbersIn().number(1204611)).toBe("1,204,611");
  expect(numbersIn("de").number(1204611)).toBe("1.204.611");
  expect(numbersIn("de").percent(67, 67, 100)).toMatch(/^67\s%$/);
  expect(numbersIn("not a language").number(1204)).toBe("1,204");
});
