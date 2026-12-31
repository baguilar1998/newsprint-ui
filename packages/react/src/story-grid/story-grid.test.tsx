import type { CSSProperties } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, onTestFinished, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { fruit, hills, quilt, stair } from "./examples/art.ts";
import { StoryGrid } from "./index.ts";

beforeEach(() => {
  document.body.style.margin = "0";
});

afterEach(() => {
  document.documentElement.style.fontSize = "";
  document.documentElement.dir = "";
});

const art = [quilt, hills, stair, fruit];
const boxOf = (element: Element) => element.getBoundingClientRect();
const list = () => page.getByRole("list").element();
const items = () => page.getByRole("listitem").elements();
const pictures = () => [...list().querySelectorAll("img")].map(boxOf);

const blank = (width: number, height: number) => ({
  src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"/>`)}`,
  width,
  height,
});

const pictureOf = (index: number) => list().querySelectorAll("img")[index]!;

const teasers = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <StoryTeaser
      // biome-ignore lint/suspicious/noArrayIndexKey: the list never changes
      key={index}
      picture={<img {...art[index % art.length]} alt="" />}
      title={<a href={`#story-${index}`}>Story {index + 1}</a>}
      details="By Ines Calloway"
    />
  ));

async function loaded() {
  await Promise.all([...document.images].map((image) => image.decode()));
  await new Promise(requestAnimationFrame);
}

async function hang(count: number, width: number) {
  await page.viewport(width, 900);
  await render(<StoryGrid aria-label="Stories">{teasers(count)}</StoryGrid>);
  await loaded();
  return pictures();
}

function expectOneHeight(boxes: DOMRect[]) {
  const heights = boxes.map(({ height }) => height);
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(1);
}

describe("the list", () => {
  test("has a name, and leaves out empty places", async () => {
    await render(
      <StoryGrid aria-label="New stories">
        {null}
        {teasers(2)}
        {false}
      </StoryGrid>,
    );
    const stories = page.getByRole("list", { name: "New stories" });
    expect(stories.getByRole("listitem").elements()).toHaveLength(2);
    expect(stories.element()).toHaveAttribute("role", "list");
  });

  test("the server's HTML needs no JavaScript to hang the pictures", async () => {
    await page.viewport(1440, 900);
    const container = document.body.appendChild(document.createElement("div"));
    onTestFinished(() => container.remove());
    const app = <StoryGrid>{teasers(3)}</StoryGrid>;
    container.innerHTML = renderToString(app);
    await loaded();
    const before = pictures().map(({ height }) => height);
    expectOneHeight(pictures());

    const onError = vi.spyOn(console, "error");
    const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(pictures().map(({ height }) => height)).toEqual(before);
    expect(onError).not.toHaveBeenCalled();
    onError.mockRestore();
    root.unmount();
  });
});

describe("pictures in a row", () => {
  test.each([900, 1440, 1920])("share one height and keep their shapes at %ipx", async (width) => {
    const boxes = await hang(4, width);
    expectOneHeight(boxes);
    for (const [index, box] of boxes.entries()) {
      const { width: w, height: h } = art[index]!;
      expect(box.width / box.height).toBeCloseTo(w / h, 1);
      expect(box.top).toBe(boxes[0]!.top);
    }
    expect(boxes[0]!.left).toBe(Math.max(32, (width - 1600) / 2));
    expect(boxes.at(-1)!.right).toBeCloseTo(width - boxes[0]!.left, 0);
    expect(document.documentElement.scrollWidth).toBe(width);
  });

  test("the height comes from what each story says about its shape, also deep inside your own element", async () => {
    await page.viewport(1440, 900);
    const shape = (ratio: number) => (
      <div style={{ "--np-story-ratio": ratio } as CSSProperties}>
        <div data-testid="shape" style={{ aspectRatio: ratio }} />
      </div>
    );
    await render(
      <StoryGrid>
        {shape(0.5)}
        {shape(2)}
        {shape(1)}
      </StoryGrid>,
    );
    const boxes = page.getByTestId("shape").elements().map(boxOf);
    expectOneHeight(boxes);
    expect(boxes[1]!.width / boxes[0]!.width).toBeCloseTo(4, 1);
  });

  test.each([1, 2])("%i do not become gigantic", async (count) => {
    const boxes = await hang(count, 1920);
    expectOneHeight(boxes);
    expect(boxes[0]!.height).toBeCloseTo(500, 0);
  });

  test("five or more hang 250px high and go on to the next row", async () => {
    const boxes = await hang(9, 1440);
    expectOneHeight(boxes);
    expect(boxes[0]!.height).toBeCloseTo(250, 0);
    expect(new Set(boxes.map(({ top }) => Math.round(top))).size).toBeGreaterThan(1);
    expect(Math.max(...boxes.map(({ right }) => right))).toBeLessThanOrEqual(1408.5);
  });

  test("a story without a picture starts at the top of the row", async () => {
    await page.viewport(1440, 900);
    await render(
      <StoryGrid>
        {teasers(2)}
        <StoryTeaser title={<a href="#words">Only words</a>} />
      </StoryGrid>,
    );
    await loaded();
    expectOneHeight(pictures());
    const words = boxOf(page.getByRole("heading", { name: "Only words" }).element());
    expect(words.top).toBeCloseTo(pictures()[0]!.top, 0);
    expect(words.width).toBeGreaterThan(200);
  });

  test("a picture that does not load leaves the others at one height", async () => {
    await page.viewport(1440, 900);
    await render(
      <StoryGrid>
        {teasers(3)}
        <StoryTeaser
          picture={<img src="data:image/png;base64,broken" width={900} height={300} alt="" />}
          title={<a href="#lost">Lost</a>}
        />
      </StoryGrid>,
    );
    await vi.waitFor(() => {
      const top = boxOf(page.getByRole("heading", { name: "Lost" }).element()).top;
      expect(Math.abs(top - pictures()[0]!.top)).toBeLessThan(2);
    });
    expectOneHeight(pictures().slice(0, 3));
    expect(boxOf(items()[3]!).width).toBeCloseTo(boxOf(items()[0]!).width, 0);
  });
});

describe("on a phone", () => {
  test("pictures are 250px high, and the row scrolls to the edges of the screen", async () => {
    const boxes = await hang(4, 390);
    expectOneHeight(boxes);
    expect(boxes[0]!.height).toBeCloseTo(250, 0);
    expect(boxes[0]!.left).toBe(16);
    expect(boxes[1]!.left).toBeLessThan(390);
    expect(boxes[1]!.right).toBeGreaterThan(390);
    expect(boxOf(list()).width).toBe(390);
    expect(document.documentElement.scrollWidth).toBe(390);
    expect(list().scrollHeight).toBe(list().clientHeight);

    list().scrollLeft = 10_000;
    await vi.waitFor(() => expect(boxOf(items().at(-1)!).right).toBeCloseTo(374, 0));
  });

  test("a very narrow picture keeps its shape, and its words get more room", async () => {
    await page.viewport(390, 900);
    await render(
      <StoryGrid>
        {teasers(1)}
        <StoryTeaser picture={<img {...blank(100, 400)} alt="" />} title={<a href="#tall">Tall</a>} />
      </StoryGrid>,
    );
    await loaded();
    expectOneHeight(pictures());
    expect(pictures()[1]!.width).toBeCloseTo(62.5, 0);
    expect(boxOf(items()[1]!).width).toBe(172);
  });

  test("words under a wide picture are never wider than the screen", async () => {
    await page.viewport(320, 900);
    await render(
      <StoryGrid>
        <StoryTeaser
          picture={<img {...blank(900, 300)} alt="" />}
          title={<a href="#wide">A very wide view of two hills, a road and the sea at dusk</a>}
          summary="The painter walked up the same hill every evening for a month, and always sat on the same stone."
        />
      </StoryGrid>,
    );
    expect(boxOf(pictureOf(0)).width).toBeCloseTo(750, 0);
    expect(boxOf(page.getByText(/The painter walked/).element()).width).toBeLessThanOrEqual(288);
  });

  test("many also stay in one row", async () => {
    const boxes = await hang(8, 390);
    expect(new Set(boxes.map(({ top }) => top)).size).toBe(1);
  });

  test("a narrow place on a wide screen works in the same way", async () => {
    await page.viewport(1440, 900);
    await render(
      <div className="np-layout" style={{ width: 400 }}>
        <StoryGrid>{teasers(6)}</StoryGrid>
      </div>,
    );
    await loaded();
    expect(pictures()[0]!.height).toBeCloseTo(250, 0);
    expect(new Set(pictures().map(({ top }) => top)).size).toBe(1);
    expect(list().scrollWidth).toBeGreaterThan(400);
  });

  test("Tab reaches every story, and shows its whole outline", async () => {
    await hang(4, 390);
    const outline = 6;
    for (const link of page.getByRole("link").elements()) {
      await pressTab();
      // Firefox also stops at the row itself.
      if (document.activeElement === list()) await pressTab();
      expect(document.activeElement).toBe(link);
      await vi.waitFor(() => {
        const { left, right, bottom } = boxOf(link);
        expect(left).toBeGreaterThanOrEqual(outline);
        expect(right).toBeLessThanOrEqual(390 - outline);
        expect(bottom + outline).toBeLessThanOrEqual(boxOf(list()).bottom);
      });
    }
    expect(list().scrollLeft).toBeGreaterThan(0);
  });

  test("the outline of a link on the last line is not cut off", async () => {
    await page.viewport(390, 900);
    await render(
      <StoryGrid>
        <StoryTeaser title={<a href="#story">Ink</a>} details={<a href="#author">Ines Calloway</a>} />
      </StoryGrid>,
    );
    const { bottom } = boxOf(page.getByRole("link", { name: "Ines Calloway" }).element());
    expect(boxOf(list()).bottom - bottom).toBeGreaterThanOrEqual(3);
  });

  test("the extra room for outlines does not move what comes after", async () => {
    await page.viewport(390, 900);
    await render(
      <>
        <StoryGrid>
          <div style={{ height: 100 }} />
        </StoryGrid>
        <div data-testid="next" style={{ paddingTop: 1 }} />
      </>,
    );
    expect(boxOf(page.getByTestId("next").element()).top - boxOf(items()[0]!).bottom).toBeCloseTo(0, 0);
  });

  test("a row without links takes focus when you ask for it", async () => {
    await page.viewport(390, 900);
    await render(
      <StoryGrid aria-label="Prints" tabIndex={0}>
        <p>One</p>
        <p>Two</p>
        <p>Three</p>
      </StoryGrid>,
    );
    await pressTab();
    expect(document.activeElement).toBe(list());
    expect(getComputedStyle(list()).outlineWidth).toBe("3px");
    expect(getComputedStyle(list()).outlineOffset).toBe("-3px");
  });

  test("a site written from right to left starts at the right", async () => {
    document.documentElement.dir = "rtl";
    const boxes = await hang(4, 390);
    expect(boxes[0]!.right).toBeCloseTo(374, 0);
    expect(boxes[1]!.right).toBeLessThan(boxes[0]!.left);
  });
});

describe("a list", () => {
  const rows = (count: number) =>
    Array.from({ length: count }, (_, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: the list never changes
      <StoryTeaser key={index} variant="list" title={<a href="#row">Row {index + 1}</a>} details="By our readers" />
    ));
  const columns = () => getComputedStyle(list()).gridTemplateColumns.split(" ").length;

  test.each([
    [1, 2],
    [2, 2],
    [3, 3],
    [4, 2],
    [6, 2],
  ])("with %i stories has %i columns", async (count, expected) => {
    await page.viewport(1440, 900);
    await render(<StoryGrid layout="list">{rows(count)}</StoryGrid>);
    expect(columns()).toBe(expected);
    expect(getComputedStyle(list()).rowGap).toBe("32px");
    expect(getComputedStyle(list()).paddingLeft).toBe("0px");
  });

  test("has one column on a phone", async () => {
    await page.viewport(390, 900);
    await render(<StoryGrid layout="list">{rows(3)}</StoryGrid>);
    expect(columns()).toBe(1);
    expect(getComputedStyle(list()).rowGap).toBe("24px");
  });

  test("draws one line above each row, also above your own element", async () => {
    await page.viewport(1440, 900);
    await render(
      <StoryGrid layout="list">
        {rows(1)}
        <p>Something else</p>
      </StoryGrid>,
    );
    const lines = items().map((item) =>
      [item, item.firstElementChild!].map((element) => Number.parseFloat(getComputedStyle(element).borderTopWidth)),
    );
    expect(lines.map(([outside, inside]) => outside! + inside!)).toEqual([1, 1]);
    const words = [page.getByRole("heading").element(), page.getByText("Something else").element()];
    expect(getComputedStyle(words[1]!.parentElement!).paddingTop).toBe("12px");
    expect(boxOf(words[0]!).top - boxOf(items()[0]!).top).toBeCloseTo(13, 0);
  });
});

test.each(["pictures", "list"] as const)("%s: long words stay in 320px with text twice as large", async (layout) => {
  await page.viewport(320, 900);
  document.documentElement.style.fontSize = "200%";
  await render(
    <StoryGrid layout={layout}>
      <StoryTeaser
        variant={layout === "list" ? "list" : "picture"}
        title={<a href="#long">Donaudampfschifffahrtsgesellschaftskapitänsmütze</a>}
      />
    </StoryGrid>,
  );
  expect(document.documentElement.scrollWidth).toBe(320);
  const heading = page.getByRole("heading").element();
  expect(heading.scrollWidth).toBeLessThanOrEqual(heading.clientWidth);
});
