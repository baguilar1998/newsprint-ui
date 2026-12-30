import { beforeEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import AccountExample from "./examples/account.tsx";
import FootnoteExample from "./examples/footnote.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import WordExample from "./examples/word.tsx";

beforeEach(() => page.viewport(390, 420));

const open = async (name: string) => {
  await page.getByRole("button", { name }).click();
  await document.fonts.ready;
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 }, force: true });
};

const picture = (name: string) => expect(page.elementLocator(document.documentElement)).toMatchScreenshot(name);

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme} style={{ position: "absolute", inset: 0 }}>
      <FootnoteExample />
      <WordExample />
    </div>,
  );
  await open("ukiyo-e");
  await picture(`popover-${theme}-${scheme}`);
});

test("links in the site header, on a wide screen", async () => {
  await page.viewport(900, 420);
  await render(<AccountExample />);
  await open("Account");
  await picture("popover-account");
});

test("on a block", async () => {
  await render(<OnABlockExample />);
  await open("Listen to this story");
  await picture("popover-on-a-block");
});
