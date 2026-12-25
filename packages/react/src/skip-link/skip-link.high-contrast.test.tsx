import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { SkipLink } from "./index.ts";

test("has a visible edge with focus in high contrast mode", async () => {
  await render(<SkipLink />);
  await userEvent.tab();
  const style = getComputedStyle(page.getByRole("link").element());
  expect(style).toMatchObject({ clipPath: "none", outlineStyle: "solid", outlineWidth: "3px" });
  expect(style.outlineColor).not.toBe(style.backgroundColor);
});
