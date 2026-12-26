import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { AccordionItem } from "./index.ts";

test("a tap opens it and leaves no hover line behind", async () => {
  await render(<AccordionItem title="Tickets">Free on Sundays.</AccordionItem>);
  expect(matchMedia("(hover: none)").matches).toBe(true);
  await page.getByText("Tickets").click();
  await expect.element(page.getByText("Free on Sundays.")).toBeVisible();
  expect(getComputedStyle(page.getByText("Tickets").element()).textDecorationLine).toBe("none");
});

test("nothing moves for people who ask for less motion", async () => {
  await render(
    <AccordionItem title="Tickets">
      <div style={{ height: 300 }}>Free on Sundays.</div>
    </AccordionItem>,
  );
  const details = document.querySelector("details") as HTMLDetailsElement;
  expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  details.open = true;
  expect(details.getBoundingClientRect().height).toBeGreaterThan(300);
  expect(document.getAnimations()).toEqual([]);
});
