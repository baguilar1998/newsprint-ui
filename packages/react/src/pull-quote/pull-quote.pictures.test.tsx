import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { PullQuote } from "./index.ts";

const words = "The blue is what made the distance possible.";
const longWords =
  "For a year and a half she drew the horses of Paris twice a week, so that nobody could say she had guessed.";

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 1200);
  await render(
    <div
      data-testid="picture"
      data-np-theme={theme}
      data-np-scheme={scheme}
      style={{ display: "grid", gap: 24, width: 390 }}
    >
      <PullQuote>{words}</PullQuote>
      <PullQuote block={theme === "bevy" ? "gin" : "blue"} source="Ruth Abara, in Letters">
        {words}
      </PullQuote>
      <PullQuote block={theme === "bevy" ? "rum" : "orange"}>{longWords}</PullQuote>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`pull-quote-${theme}-${scheme}`);
});

test("on a desktop", async () => {
  await page.viewport(1440, 1200);
  await render(
    <div data-testid="picture" style={{ display: "grid", gap: 24 }}>
      <PullQuote block="blue" source="Ruth Abara, in Letters">
        {words}
      </PullQuote>
      <PullQuote block="orange">{longWords}</PullQuote>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot("pull-quote-desktop");
});

test("a link with focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ display: "grid", gap: 24, width: 390 }}>
      <PullQuote block="green" source={<a href="#focus">With focus</a>}>
        Slow Looms
      </PullQuote>
      <PullQuote block="pink" source={<a href="#hover">With the mouse on it</a>}>
        Paper Weather
      </PullQuote>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await page.getByRole("link", { name: "With the mouse on it" }).hover();
  await expect(page.getByTestId("picture")).toMatchScreenshot("pull-quote-link");
});
