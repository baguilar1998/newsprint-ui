import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Radio, RadioGroup } from "./index.ts";

test("a tap chooses, and leaves no hover look behind", async () => {
  await render(
    <RadioGroup label="How often?">
      <Radio value="daily">Daily</Radio>
      <Radio value="weekly">Weekly</Radio>
    </RadioGroup>,
  );
  expect(matchMedia("(hover: none)").matches).toBe(true);
  await page.getByText("Weekly").click();
  await expect.element(page.getByRole("radio", { name: "Weekly" })).toBeChecked();
  await page.getByText("Daily").click();
  const weekly = getComputedStyle(page.getByRole("radio", { name: "Weekly" }).element());
  expect(weekly.borderTopWidth).toBe("1px");
});
