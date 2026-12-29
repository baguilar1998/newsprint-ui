import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Carousel } from "./index.ts";

test("the arrows, the dimmed arrow and focus stay clear in high contrast mode", async () => {
  await render(
    <Carousel label="Views" layout="one">
      <p>One</p>
      <p>Two</p>
    </Carousel>,
  );
  const next = page.getByRole("button", { name: "Next" });
  await expect.element(next).toBeVisible();
  const style = (name: string) => getComputedStyle(page.getByRole("button", { name }).element());
  expect(style("Previous").color).not.toBe(style("Next").color);
  expect(style("Next").borderTopStyle).toBe("solid");
  await userEvent.tab();
  expect(getComputedStyle(page.getByRole("list").element()).outlineStyle).toBe("solid");
});
