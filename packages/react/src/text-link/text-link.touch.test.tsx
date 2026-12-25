import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextLink } from "./index.ts";

test("a tap leaves no thicker line behind", async () => {
  await render(<TextLink href="#blue">Prussian blue</TextLink>);
  await page.getByRole("link").click();
  expect(getComputedStyle(page.getByRole("link").element()).textDecorationThickness).toBe("1px");
});
