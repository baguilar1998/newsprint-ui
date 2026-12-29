import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Card } from "./index.ts";

test.each([undefined, "blue"])("the card keeps an edge in high contrast mode, with block %s", async (block) => {
  await render(<Card data-testid="card" title="Friend" block={block} />);
  const { outlineStyle, outlineColor } = getComputedStyle(page.getByTestId("card").element());
  expect(outlineStyle).toBe("solid");
  expect(outlineColor).not.toBe(getComputedStyle(document.documentElement).backgroundColor);
});
