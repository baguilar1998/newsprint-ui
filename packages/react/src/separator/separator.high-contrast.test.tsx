import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Separator } from "./index.ts";

test("every look still shows in high contrast mode", async () => {
  await render(
    <>
      <Separator className="line" />
      <Separator className="double" variant="double" />
      <Separator className="squares" variant="squares" />
      <Separator className="vertical" orientation="vertical" />
    </>,
  );
  const paper = getComputedStyle(document.documentElement).backgroundColor;
  const styleOf = (name: string, part?: string) =>
    getComputedStyle(document.querySelector(`.${name}`) as Element, part);
  expect(styleOf("line").borderBlockStartWidth).toBe("1px");
  expect(styleOf("line").borderBlockStartColor).not.toBe(paper);
  expect(styleOf("double").borderBlockStartColor).not.toBe(paper);
  expect(styleOf("double").borderBlockEndColor).not.toBe(paper);
  expect(styleOf("squares").borderInlineStartColor).not.toBe(paper);
  expect(styleOf("squares", "::before").borderInlineStartColor).not.toBe(paper);
  expect(styleOf("vertical").borderInlineStartColor).not.toBe(paper);
});
