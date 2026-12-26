import { afterEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Figure } from "./index.ts";

const drawing = (
  <svg viewBox="0 0 320 120" role="img" aria-label="A black square beside an orange circle.">
    <rect width="320" height="120" fill="#cbbca6" />
    <path d="M30 30h60v60H30z" />
    <circle cx="230" cy="60" r="40" fill="#f3a36d" />
  </svg>
);

const caption = (
  <>
    <i>Square and Circle</i>, from the show <a href="#show">Paper Weather</a>.
  </>
);

afterEach(() => page.viewport(414, 896));

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  const figures = (
    <>
      <div style={{ padding: 16 }}>
        <Figure caption={caption} credit="Drawing by Ruth Abara">
          {drawing}
        </Figure>
      </div>
      <Figure width="full" caption={caption} credit="Drawing by Ruth Abara" style={{ paddingBottom: 16 }}>
        {drawing}
      </Figure>
    </>
  );
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      {figures}
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>{figures}</div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`figure-${theme}-${scheme}`);
});

test("full on a desktop, with its caption in the page's columns", async () => {
  await page.viewport(1200, 896);
  await render(
    <div data-testid="picture">
      <Figure width="full" caption={caption} credit="Drawing by Ruth Abara" style={{ paddingBottom: 16 }}>
        {drawing}
      </Figure>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot("figure-full-desktop");
});

test.each(["column", "full"] as const)("focus on the picture and hover in the caption, %s", async (width) => {
  await render(
    <div data-testid="picture" style={{ width: 392, padding: 16 }}>
      <Figure width={width} caption={caption}>
        <a href="#print">{drawing}</a>
      </Figure>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Paper Weather" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot(`figure-focus-and-hover-${width}`);
});
