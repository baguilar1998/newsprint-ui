import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { TextLink } from "../text-link/index.ts";
import { Heading } from "./index.ts";

const stack = { display: "grid", gap: 16, padding: 16 } as const;

function Headings() {
  return (
    <>
      <Heading level={1}>Slow Looms</Heading>
      <Heading size="display">Apples, and nothing else</Heading>
      <Heading size="lead">Rosa Bonheur goes to market</Heading>
      <Heading>
        More about <TextLink href="#blue">blue</TextLink>
      </Heading>
      <Heading level={3}>
        <a href="#story">A crooked stair in Chartres</a>
      </Heading>
    </>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={stack}>
        <Headings />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={stack}>
        <Headings />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`heading-${theme}-${scheme}`);
});

test("headline link with hover and focus", async () => {
  await render(
    <div data-testid="picture" style={{ ...stack, gap: 32, width: 392 }}>
      <Heading level={3}>
        <a href="#focus">With focus</a>
      </Heading>
      <Heading level={3}>
        <a href="#hover">With the mouse on it</a>
      </Heading>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await page.getByRole("link", { name: "With the mouse on it" }).hover();
  await expect(page.getByTestId("picture")).toMatchScreenshot("heading-link");
});
