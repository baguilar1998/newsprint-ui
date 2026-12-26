import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { SiteFooter } from "./index.ts";

test("the current page and focus stay visible in high contrast mode", async () => {
  await render(
    <SiteFooter>
      <a href="#about" aria-current="page">
        About
      </a>
    </SiteFooter>,
  );
  const style = getComputedStyle(page.getByRole("link").element());
  expect(style).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "3px" });
  await userEvent.tab();
  expect(style.outlineStyle).toBe("solid");
});
