import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { SiteFooter } from "./index.ts";

const pages = ["About us", "Visit", "Shop", "Press", "Jobs", "Accessibility", "Terms", "Privacy"];

const links = (names: string[]) =>
  names.map((name) => (
    <a key={name} href={`#${name}`} aria-current={name === "Visit" ? "page" : undefined}>
      {name}
    </a>
  ));

function Footers({ block }: { block: string }) {
  return (
    <>
      <SiteFooter name="Proof" note="14 Canal Street, Leeds. Open Tuesday to Sunday, 10 to 6.">
        {links(pages.slice(0, 3))}
      </SiteFooter>
      <SiteFooter data-np-block={block} name="Canal Print Museum">
        {links(pages)}
      </SiteFooter>
    </>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(1240, 1200);
  await render(
    <div
      data-testid="picture"
      data-np-theme={theme}
      data-np-scheme={scheme}
      style={{ width: 1200, pointerEvents: "none" }}
    >
      <Footers block={theme === "bevy" ? "gin" : "blue"} />
      <div style={{ width: 390 }}>
        <Footers block={theme === "bevy" ? "gin" : "blue"} />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`site-footer-${theme}-${scheme}`);
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 390 }}>
      <SiteFooter name="Proof">{links(["Focus", "Hover"])}</SiteFooter>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Hover" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("site-footer-focus-and-hover");
});
