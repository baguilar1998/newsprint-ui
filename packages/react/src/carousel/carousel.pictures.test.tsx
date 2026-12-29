import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Figure } from "../figure/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { fruit, hills, quilt, stair } from "./examples/art.ts";
import { Carousel } from "./index.ts";

const works = [
  { name: "Two hills at dusk", art: hills },
  { name: "A crooked stair", art: stair },
  { name: "Cut, fold, stitch", art: quilt },
  { name: "Three apples", art: fruit },
];

const Carousels = () => (
  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 48, paddingBlock: 24 }}>
    <Carousel label="Stories">
      {works.map(({ name, art }) => (
        <StoryTeaser
          key={name}
          picture={<img {...art} alt="" />}
          title={<a href="#story">{name}</a>}
          details="By Ines Calloway"
        />
      ))}
    </Carousel>
    <Carousel label="Views" layout="one" style={{ width: "min(24rem, 100% - 2rem)", marginInline: "auto" }}>
      {works.slice(1).map(({ name, art }) => (
        <Figure key={name} caption={name} credit="Ruth Abara">
          <img {...art} alt="" />
        </Figure>
      ))}
    </Carousel>
  </div>
);

test.each([
  ["default", "light", 1000],
  ["default", "dark", 390],
  ["bevy", "light", 390],
  ["bevy", "dark", 1000],
])("%s theme, %s, %ipx", async (theme, scheme, width) => {
  await page.viewport(width, 2400);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
      <Carousels />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Carousels />
      </div>
    </div>,
  );
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 } });
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
  for (const next of page.getByRole("button", { name: "Next" }).elements()) await expect.element(next).toBeVisible();
  await expect(page.getByTestId("picture")).toMatchScreenshot(`carousel-${theme}-${scheme}`);
});
