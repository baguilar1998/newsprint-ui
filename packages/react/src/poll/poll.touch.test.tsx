import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Poll } from "./index.ts";

test("the answers and the buttons are large enough for a finger", async () => {
  await render(
    <Poll
      question="Open late?"
      seeResultsText="See the results"
      onVote={() => {}}
      options={[
        { value: "yes", label: "Yes", votes: 2 },
        { value: "no", label: "No", votes: 1 },
      ]}
    />,
  );
  const buttons = page.getByRole("button").elements();
  const answers = [...document.querySelectorAll(".np-choice-label")];
  expect([...buttons, ...answers]).toHaveLength(4);
  for (const control of [...buttons, ...answers]) {
    const { width, height } = control.getBoundingClientRect();
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(44);
  }
  await page.getByText("Yes").click();
  await page.getByRole("button", { name: "Vote" }).click();
  await expect.element(page.getByText("Your vote")).toBeVisible();
});
