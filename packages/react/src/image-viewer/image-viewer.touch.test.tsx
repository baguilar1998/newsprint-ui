import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Figure } from "../figure/index.ts";
import { hills, quilt, stair } from "./examples/art.ts";
import { ImageViewer, ImageViewerPicture } from "./index.ts";

type Finger = [x: number, y: number];

const stage = () => document.querySelector<HTMLElement>(".np-image-viewer-stage")!;
const sheet = () => document.querySelector(".np-image-viewer-sheet")!.getBoundingClientRect();
const count = () => document.querySelector(".np-image-viewer-count")!.textContent;

const touch = (type: string, on: Finger[], lifted: Finger[] = []) => {
  const target = stage();
  const fingers = (places: Finger[]) =>
    places.map(([clientX, clientY], identifier) => new Touch({ identifier, target, clientX, clientY }));
  const event = new TouchEvent(type, {
    bubbles: true,
    cancelable: true,
    touches: fingers(on),
    changedTouches: fingers(lifted),
  });
  target.dispatchEvent(event);
  return event.defaultPrevented;
};

const swipe = (from: Finger, to: Finger) => {
  touch("touchstart", [from]);
  touch("touchmove", [to]);
  touch("touchend", [], [to]);
};

const open = async () => {
  await page.viewport(390, 700);
  await render(
    <ImageViewer>
      {[hills, stair, quilt].map((art, index) => (
        <Figure key={art.src} caption={`Number ${index + 1}.`}>
          <ImageViewerPicture>
            <img {...art} alt={`Work ${index + 1}`} />
          </ImageViewerPicture>
        </Figure>
      ))}
    </ImageViewer>,
  );
  await page.getByRole("button", { name: "Look closer Work 1" }).click();
  await expect.poll(() => stage()?.querySelector("img")?.complete).toBe(true);
};

test("opens without movement for people who ask for less motion, and a zoomed picture jumps", async () => {
  await open();
  expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  expect(document.getAnimations()).toEqual([]);
  const zoomIn = page.getByRole("button", { name: "Zoom in" });
  await zoomIn.click();
  await zoomIn.click();
  const { scrollLeft } = stage();
  const { left, top, width, height } = stage().getBoundingClientRect();
  stage().dispatchEvent(
    new MouseEvent("click", { bubbles: true, clientX: left + width / 2 + 60, clientY: top + height / 2 }),
  );
  expect(Math.abs(stage().scrollLeft - scrollLeft - 60)).toBeLessThan(2);
});

test("every button is large enough for a finger", async () => {
  await open();
  const buttons = page.getByRole("button").elements();
  expect(buttons.length).toBeGreaterThanOrEqual(5);
  for (const button of buttons) {
    const { width, height } = button.getBoundingClientRect();
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(44);
  }
});

test("two fingers zoom around the place between them, and the browser does not", async () => {
  await open();
  const { width } = sheet();
  touch("touchstart", [
    [100, 350],
    [200, 350],
  ]);
  const spot = (150 - sheet().left) / width;
  expect(
    touch("touchmove", [
      [50, 350],
      [250, 350],
    ]),
  ).toBe(true);
  expect(sheet().width).toBeCloseTo(2 * width, 0);
  expect((150 - sheet().left) / sheet().width).toBeCloseTo(spot, 1);
  touch("touchmove", [
    [145, 350],
    [155, 350],
  ]);
  touch("touchend", [[145, 350]], [[155, 350]]);
  touch("touchend", [], [[20, 350]]);
  expect(sheet().width).toBeCloseTo(width, 0);
  expect(count()).toBe("1 of 3");
});

test("a finger pushes the whole picture aside for the next one, but not a zoomed one", async () => {
  await open();
  swipe([300, 350], [180, 360]);
  await expect.poll(count).toBe("2 of 3");
  swipe([100, 350], [240, 340]);
  await expect.poll(count).toBe("1 of 3");
  swipe([300, 200], [220, 500]);
  swipe([300, 350], [280, 350]);
  await page.getByRole("button", { name: "Zoom in" }).click();
  swipe([300, 350], [150, 350]);
  expect(count()).toBe("1 of 3");
  expect(getComputedStyle(stage()).touchAction).toBe("pan-x pan-y");
});
