import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Figure } from "../figure/index.ts";
import { fruit, hills, stair } from "./examples/art.ts";
import { ImageViewer, ImageViewerPicture } from "./index.ts";

const works = [
  { name: "Two hills", caption: "The valley, from the door.", art: hills },
  { name: "A crooked stair", caption: "Up to the studio.", art: stair },
  { name: "Fruit", caption: "Lunch.", art: fruit },
];

const Viewer = () => (
  <ImageViewer label="A day in the studio">
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(9rem, 1fr))", gap: 16 }}>
      {works.map(({ name, caption, art }) => (
        <Figure key={name} caption={caption} credit="Ruth Abara">
          <ImageViewerPicture>
            <img {...art} alt={name} />
          </ImageViewerPicture>
        </Figure>
      ))}
    </div>
  </ImageViewer>
);

const ready = async () => {
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 300 }, force: true });
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
};

const open = async (name: string) => {
  await page.getByRole("button", { name: `Look closer ${name}` }).click();
  await expect.element(page.getByRole("button", { name: "Zoom in" })).toBeVisible();
  await ready();
};

const whole = () => page.elementLocator(document.documentElement);

test.each([
  ["default", "light", 1000, "A crooked stair"],
  ["default", "dark", 390, "Two hills"],
  ["bevy", "light", 390, "A crooked stair"],
  ["bevy", "dark", 1000, "Two hills"],
])("%s theme, %s, %ipx", async (theme, scheme, width, name) => {
  await page.viewport(width, 700);
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme} style={{ position: "absolute", inset: 0 }}>
      <Viewer />
    </div>,
  );
  await open(name);
  await expect(whole()).toMatchScreenshot(`image-viewer-${theme}-${scheme}`);
});

test("on the page and on a block, with focus on a button", async () => {
  await page.viewport(700, 700);
  await render(
    <div data-testid="picture" style={{ width: 700 }}>
      <div style={{ padding: 24 }}>
        <Viewer />
      </div>
      <div data-np-block="blue" style={{ padding: 24 }}>
        <Viewer />
      </div>
    </div>,
  );
  await expect.element(page.getByRole("button").first()).toBeVisible();
  await pressTab();
  await ready();
  await expect(page.getByTestId("picture")).toMatchScreenshot("image-viewer-on-the-page");
});

test("zoomed, from right to left, on a phone on its side", async () => {
  await page.viewport(667, 375);
  await render(
    <div dir="rtl">
      <Viewer />
    </div>,
  );
  await open("Two hills");
  await page.getByRole("button", { name: "Zoom in" }).click();
  await ready();
  await expect(whole()).toMatchScreenshot("image-viewer-zoomed-from-right-to-left");
});
