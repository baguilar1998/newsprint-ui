import { beforeEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { StoryLabel } from "../story-label/index.ts";
import { Text } from "../text/index.ts";
import { ArticleHeader } from "./index.ts";

function Header({ block }: { block?: string }) {
  return (
    <ArticleHeader
      block={block}
      label={<StoryLabel>Printmaking</StoryLabel>}
      title="The blue that came from Berlin"
      summary="Hokusai’s most famous wave is Japanese in every line. Its colour began in a German workshop."
    >
      <Text size="base">By Ines Calloway, 18 December 2026</Text>
      <Button>Save</Button>
      <Button>Share</Button>
    </ArticleHeader>
  );
}

beforeEach(() => page.viewport(414, 1200));

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <Header />
      <Header block={theme === "bevy" ? "gin" : "blue"} />
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`article-header-${theme}-${scheme}`);
});

test("on a wide screen", async () => {
  await page.viewport(1440, 1200);
  await render(
    <div data-testid="picture">
      <Header block="blue" />
      <ArticleHeader title="What the number under a print really tells you, and what it never will" />
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot("article-header-wide");
});

test("a plain link with focus, and one with the mouse on it", async () => {
  await render(
    <div data-testid="picture" style={{ width: 392 }}>
      <ArticleHeader
        block="blue"
        title="After the wave"
        summary={
          <>
            From <a href="#blue">Prussian blue</a> to <a href="#indigo">indigo</a>.
          </>
        }
      />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "indigo" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("article-header-links");
});
