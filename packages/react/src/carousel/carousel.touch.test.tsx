import { describe, expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Figure } from "../figure/index.ts";
import { fruit, hills, quilt, stair } from "./examples/art.ts";
import { Carousel } from "./index.ts";

test("goes to the next slide at once for people who ask for less motion", async () => {
  expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  await render(
    <Carousel label="Views" layout="one">
      <p>One</p>
      <p>Two</p>
      <p>Three</p>
    </Carousel>,
  );
  const next = page.getByRole("button", { name: "Next" });
  await expect.element(next).toBeVisible();
  const list = page.getByRole("list").element();
  const [first, second] = page.getByRole("listitem").elements() as HTMLElement[];
  (next.element() as HTMLElement).click();
  expect(Math.abs(list.scrollLeft - (second!.offsetLeft - first!.offsetLeft))).toBeLessThan(2);
});

test("the arrows are large enough for a finger", async () => {
  await render(
    <Carousel label="Views" layout="one">
      <p>One</p>
      <p>Two</p>
    </Carousel>,
  );
  for (const button of page.getByRole("button").elements()) {
    const { width, height } = button.getBoundingClientRect();
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(44);
  }
});

const settled = () => new Promise((resolve) => setTimeout(resolve, 200));

describe.each(["ltr", "rtl"])("pictures of many shapes, %s", (dir) => {
  test.each([320, 390, 700, 1000, 1280, 1440, 1920])("the arrows show each one whole, at %ipx", async (width) => {
    await page.viewport(width, 900);
    await render(
      <div dir={dir}>
        <Carousel label="Views">
          {[hills, stair, quilt, fruit, stair, hills, quilt].map((art, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the slides never change
            <Figure key={index}>
              <img {...art} alt="" />
            </Figure>
          ))}
        </Carousel>
      </div>,
    );
    const count = document.querySelector(".np-carousel-count") as HTMLElement;
    await expect.poll(() => count.textContent).not.toBe("");

    const walk = async (name: string) => {
      const button = page.getByRole("button", { name }).element() as HTMLElement;
      const seen = new Set<number>();
      for (let press = 0; press < 10; press++) {
        const [first, last] = count.textContent!.match(/\d+/g)!.map(Number);
        const shown = count.textContent!.includes("to") ? last! : first!;
        for (let slide = first!; slide <= shown; slide++) seen.add(slide);
        if (button.getAttribute("aria-disabled") === "true") break;
        button.click();
        await Promise.resolve();
        const atOnce = count.textContent;
        await settled();
        expect(count.textContent).toBe(atOnce);
      }
      return [...seen].sort();
    };

    expect(await walk("Next")).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(await walk("Previous")).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });
});
