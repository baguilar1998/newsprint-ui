import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Radio, RadioGroup } from "./index.ts";

test("the chosen one has a thick ring", async () => {
  await render(
    <RadioGroup label="How often?" defaultValue="weekly">
      <Radio value="daily">Daily</Radio>
      <Radio value="weekly">Weekly</Radio>
    </RadioGroup>,
  );
  const style = (name: string) => getComputedStyle(page.getByRole("radio", { name }).element());
  expect(style("Daily").borderTopWidth).toBe("1px");
  expect(style("Weekly").borderTopWidth).toBe("8px");
  expect(style("Weekly").borderTopColor).not.toBe(style("Weekly").backgroundColor);
});
