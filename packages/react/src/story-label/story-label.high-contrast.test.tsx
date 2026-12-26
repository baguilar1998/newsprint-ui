import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { StoryLabel } from "./index.ts";

test("in high contrast mode there is no square and no gap in its place", async () => {
  await render(
    <StoryLabel block="blue" data-testid="label">
      <a href="#printmaking">Printmaking</a>
    </StoryLabel>,
  );
  const link = page.getByRole("link").element();
  expect(link.getBoundingClientRect().left).toBe(page.getByTestId("label").element().getBoundingClientRect().left);
  expect(getComputedStyle(link).textDecorationLine).toBe("underline");
});
