import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { TextLink } from "../text-link/index.ts";
import { TagList } from "./index.ts";

function Tags() {
  return (
    <div style={{ padding: 16 }}>
      <TagList aria-label="Topics">
        <TextLink href="#hokusai">Hokusai</TextLink>
        <TextLink href="#woodblock">Woodblock prints</TextLink>
        <TextLink href="#century">Printing in the nineteenth century, in Japan and Europe</TextLink>
        <span>Only a word</span>
        <Button variant="text" aria-pressed>
          Prints
        </Button>
        <Button variant="text">Quilts</Button>
      </TagList>
    </div>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 360 }}>
      <Tags />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Tags />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`tag-list-${theme}-${scheme}`);
});

test("focus", async () => {
  await render(
    <div data-testid="picture" style={{ width: 360, padding: 16 }}>
      <TagList aria-label="Topics">
        <TextLink href="#hokusai">Hokusai</TextLink>
        <TextLink href="#pigments">Pigments</TextLink>
      </TagList>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await expect(page.getByTestId("picture")).toMatchScreenshot("tag-list-focus");
});
