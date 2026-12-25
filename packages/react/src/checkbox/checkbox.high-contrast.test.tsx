import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Checkbox } from "./index.ts";

test("the tick stands out from its box", async () => {
  await render(<Checkbox defaultChecked>Send me the letter</Checkbox>);
  const box = page.getByRole("checkbox").element();
  const tick = getComputedStyle(box.nextElementSibling!);
  expect(tick.visibility).toBe("visible");
  expect(tick.stroke).not.toBe(getComputedStyle(box).backgroundColor);
  expect(getComputedStyle(box).borderTopColor).not.toBe(getComputedStyle(box).backgroundColor);
});
