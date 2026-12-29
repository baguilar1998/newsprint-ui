import { beforeEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import Filters from "./examples/filters.tsx";
import MenuExample from "./examples/menu.tsx";

beforeEach(() => page.viewport(390, 700));

const open = async (name: string) => {
  await page.getByRole("button", { name }).click();
  await document.fonts.ready;
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 }, force: true });
};

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme} style={{ position: "absolute", inset: 0 }}>
      <MenuExample />
    </div>,
  );
  await open("Menu");
  await expect(page.elementLocator(document.documentElement)).toMatchScreenshot(`drawer-${theme}-${scheme}`);
});

test("filters, longer than the window", async () => {
  await render(<Filters />);
  await open("Filters");
  await expect(page.elementLocator(document.documentElement)).toMatchScreenshot("drawer-filters");
});

test("from the left, on a wide screen, with focus on a link", async () => {
  await page.viewport(900, 640);
  await render(
    <div dir="rtl">
      <MenuExample />
    </div>,
  );
  await open("Menu");
  await pressTab();
  await pressTab();
  await expect(page.elementLocator(document.documentElement)).toMatchScreenshot("drawer-wide-from-the-left");
});
