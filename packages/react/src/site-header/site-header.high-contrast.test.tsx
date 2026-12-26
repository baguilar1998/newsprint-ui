import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { SiteHeader } from "./index.ts";

test("the current page and focus stay visible in high contrast mode", async () => {
  await render(
    <SiteHeader name={<a href="#front">Proof</a>}>
      <a href="#stories" aria-current="page">
        Stories
      </a>
      <a href="#works">Works</a>
    </SiteHeader>,
  );
  const styleOf = (name: string) => getComputedStyle(page.getByRole("link", { name }).element());
  expect(styleOf("Stories").textDecorationLine).toBe("underline");
  expect(styleOf("Works").textDecorationLine).toBe("none");
  await userEvent.tab();
  expect(styleOf("Proof")).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
});
