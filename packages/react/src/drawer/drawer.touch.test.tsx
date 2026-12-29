import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import MenuExample from "./examples/menu.tsx";
import { Drawer } from "./index.ts";

test("opens without movement for people who ask for less motion", async () => {
  await render(<Drawer title="Menu" open />);
  await expect.element(page.getByRole("dialog")).toBeVisible();
  expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  expect(document.getAnimations()).toEqual([]);
});

test("every link in a menu is large enough for a finger, along its whole row", async () => {
  await page.viewport(320, 568);
  await render(<MenuExample />);
  await page.getByRole("button", { name: "Menu" }).click();
  const nav = page.getByRole("navigation", { name: "All sections" });
  for (const link of nav.getByRole("link").elements()) {
    const { width, height } = link.getBoundingClientRect();
    expect(height).toBeGreaterThanOrEqual(44);
    expect(width).toBeGreaterThanOrEqual(nav.element().getBoundingClientRect().width);
  }
});
