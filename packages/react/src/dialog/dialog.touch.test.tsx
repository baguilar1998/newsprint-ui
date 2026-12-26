import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Dialog } from "./index.ts";

test("opens without movement for people who ask for less motion", async () => {
  await render(<Dialog title="Share" open />);
  await expect.element(page.getByRole("dialog")).toBeVisible();
  expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  expect(document.getAnimations()).toEqual([]);
});
