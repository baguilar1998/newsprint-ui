import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { SiteHeader } from "./index.ts";

test("a tap leaves no hover line behind", async () => {
  await render(
    <SiteHeader name={<a href="#front">Proof</a>}>
      <a href="#stories">Stories</a>
    </SiteHeader>,
  );
  expect(matchMedia("(hover: none)").matches).toBe(true);
  for (const name of ["Proof", "Stories"]) {
    await page.getByRole("link", { name }).click();
    expect(getComputedStyle(page.getByRole("link", { name }).element()).textDecorationLine).toBe("none");
  }
});
