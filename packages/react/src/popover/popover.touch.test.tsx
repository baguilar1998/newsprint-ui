import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import ShareExample from "./examples/share.tsx";
import { Footnote } from "./index.ts";

test("every row is large enough for a finger, along the whole panel", async () => {
  await page.viewport(320, 568);
  await render(<ShareExample />);
  await page.getByRole("button", { name: "Share this story" }).click();
  const rows = document.querySelectorAll("[popover] li > *");
  expect(rows.length).toBe(3);
  for (const row of rows) {
    const { width, height } = row.getBoundingClientRect();
    expect(height).toBeGreaterThanOrEqual(44);
    expect(width).toBeGreaterThan(260);
  }
});

test("a tap opens a note, a tap on the page closes it, and nothing moves", async () => {
  await render(
    <p style={{ height: 300 }}>
      Made in Berlin.<Footnote number={1}>By accident.</Footnote>
    </p>,
  );
  await page.getByRole("button", { name: "Note 1" }).click();
  await expect.element(page.getByRole("note")).toBeVisible();
  expect(document.getAnimations()).toEqual([]);
  await userEvent.click(document.querySelector("p")!, { position: { x: 20, y: 250 } });
  await expect.element(page.getByRole("note")).not.toBeInTheDocument();
});
