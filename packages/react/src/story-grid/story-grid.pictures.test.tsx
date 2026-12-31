import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { StoryTeaser } from "../story-teaser/index.ts";
import { hills, quilt, stair } from "./examples/art.ts";
import { StoryGrid } from "./index.ts";

const pictures = [
  { name: "Cut, fold, stitch", art: quilt },
  { name: "Two hills at dusk", art: hills },
  { name: "A crooked stair", art: stair },
].map(({ name, art }) => (
  <StoryTeaser
    key={name}
    picture={<img {...art} alt="" />}
    title={<a href="#story">{name}</a>}
    details="By Ines Calloway"
  />
));

const rows = ["The number under a print", "The mill that weaves by the inch", "Letters"].map((name) => (
  <StoryTeaser key={name} variant="list" title={<a href="#story">{name}</a>} details="By our readers" />
));

const Stories = () => (
  <div style={{ paddingBlock: 24 }}>
    <StoryGrid>{pictures}</StoryGrid>
    <StoryGrid layout="list" style={{ margin: "48px var(--np-layout-margin) 0" }}>
      {rows}
    </StoryGrid>
  </div>
);

const ready = async () => {
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 } });
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
};

test.each([
  ["default", "light", 1000],
  ["default", "dark", 390],
  ["bevy", "light", 390],
  ["bevy", "dark", 1000],
])("%s theme, %s, %ipx", async (theme, scheme, width) => {
  await page.viewport(width, 1600);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
      <Stories />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Stories />
      </div>
    </div>,
  );
  await ready();
  await expect(page.getByTestId("picture")).toMatchScreenshot(`story-grid-${theme}-${scheme}`);
});

test("many, and one without a picture", async () => {
  await page.viewport(1000, 1200);
  await render(
    <div data-testid="picture" style={{ width: 1000, paddingBlock: 24 }}>
      <StoryGrid>
        {pictures}
        <StoryTeaser title={<a href="#story">Only words</a>} details="By our readers" />
        {pictures}
      </StoryGrid>
    </div>,
  );
  await ready();
  await expect(page.getByTestId("picture")).toMatchScreenshot("story-grid-many");
});

test("focus on a story that was half out of sight", async () => {
  await page.viewport(390, 900);
  await render(
    <div data-testid="picture" style={{ width: 390, paddingBlock: 24 }}>
      <StoryGrid>{pictures}</StoryGrid>
    </div>,
  );
  await ready();
  await pressTab();
  await pressTab();
  await expect(page.getByTestId("picture")).toMatchScreenshot("story-grid-focus");
});
