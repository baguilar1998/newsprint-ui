import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Checkbox } from "./index.ts";

test("a tap leaves no hover look behind", async () => {
  await render(<Checkbox>Send me the letter</Checkbox>);
  expect(matchMedia("(hover: none)").matches).toBe(true);
  const box = page.getByRole("checkbox");
  await page.getByText("Send me the letter").click();
  await expect.element(box).toBeChecked();
  await page.getByText("Send me the letter").click();
  await expect.element(box).not.toBeChecked();
  expect(getComputedStyle(box.element()).borderTopWidth).toBe("1px");
});
