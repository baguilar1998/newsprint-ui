import { useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { ArticleText } from "../article-text/index.ts";
import { Figure } from "../figure/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { fruit, hills, quilt, stair } from "./examples/art.ts";
import { Carousel, type CarouselProps } from "./index.ts";

beforeEach(() => {
  document.body.style.margin = "0";
});

afterEach(() => {
  document.documentElement.style.fontSize = "";
  document.documentElement.dir = "";
});

const art = [hills, stair, quilt, fruit];
const boxOf = (element: Element) => element.getBoundingClientRect();
const list = () => page.getByRole("list").element() as HTMLElement;
const items = () => page.getByRole("listitem").elements();
const pictures = () => [...list().querySelectorAll("img")].map(boxOf);
const next = page.getByRole("button", { name: "Next" });
const previous = page.getByRole("button", { name: "Previous" });
const count = () => document.querySelector(".np-carousel-count") as HTMLElement;
const isOff = (button: typeof next) => button.element().getAttribute("aria-disabled") === "true";

const blocks = (total: number, width = 300) =>
  Array.from({ length: total }, (_, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the slides never change
    <div key={index} style={{ width, height: 100 }}>
      Slide {index + 1}
    </div>
  ));

const figures = (total: number) =>
  Array.from({ length: total }, (_, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the slides never change
    <Figure key={index} caption={`Picture ${index + 1}, with a caption that is much longer than the picture is wide.`}>
      <img {...art[index % art.length]} alt="" />
    </Figure>
  ));

const teasers = (total: number) =>
  Array.from({ length: total }, (_, index) => (
    <StoryTeaser
      // biome-ignore lint/suspicious/noArrayIndexKey: the slides never change
      key={index}
      picture={<img {...art[index % art.length]} alt="" />}
      title={<a href={`#story-${index}`}>Story {index + 1}</a>}
    />
  ));

function PageWithState() {
  const [saved, setSaved] = useState(0);
  return (
    <>
      <Carousel label="Views">{blocks(8)}</Carousel>
      <button type="button" onClick={() => setSaved(saved + 1)}>
        Saved {saved}
      </button>
    </>
  );
}

async function show(props: Partial<CarouselProps>, width = 1000) {
  await page.viewport(width, 900);
  const screen = await render(<Carousel label="Views" {...props} />);
  await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  return screen;
}

/** Waits until the movement is over. */
async function atRest() {
  let last = Number.NaN;
  await vi.waitFor(
    () => {
      const { scrollLeft } = list();
      const moved = scrollLeft !== last;
      last = scrollLeft;
      if (moved) throw new Error("It still moves");
    },
    { interval: 150, timeout: 4000 },
  );
}

const startsAtTheMargin = (index: number, margin = 32) =>
  expect.poll(() => Math.abs(boxOf(items()[index]!).left - margin)).toBeLessThan(2);

describe("what it is", () => {
  test("a group with a name, a list, and two arrows with names", async () => {
    await show({ children: [null, ...blocks(6), false] });
    await expect.element(page.getByRole("group", { name: "Views" })).toBeVisible();
    expect(items()).toHaveLength(6);
    await expect.element(previous).toBeVisible();
    await expect.element(next).toBeVisible();
  });

  test("every word can be replaced", async () => {
    await show({
      children: blocks(6),
      previousText: "Précédent",
      nextText: "Suivant",
      countText: ({ first, last, total }) => `${first} à ${last} sur ${total}`,
    });
    await expect.element(page.getByRole("button", { name: "Précédent" })).toBeVisible();
    await expect.element(page.getByRole("button", { name: "Suivant" })).toBeVisible();
    await expect.element(page.getByText("1 à 2 sur 6")).toBeVisible();
  });

  test("the server's HTML has every slide, keeps room for the arrows, and starts without a mismatch", async () => {
    await page.viewport(1000, 900);
    const container = document.body.appendChild(document.createElement("div"));
    onTestFinished(() => container.remove());
    const app = <Carousel label="Views">{blocks(6)}</Carousel>;
    container.innerHTML = renderToString(app);
    expect(items()).toHaveLength(6);
    expect(list().scrollWidth).toBeGreaterThan(list().clientWidth);
    const controls = container.querySelector(".np-carousel-controls") as HTMLElement;
    expect(getComputedStyle(controls).visibility).toBe("hidden");
    const { height } = boxOf(container);

    const onError = vi.spyOn(console, "error");
    const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
    await expect.poll(() => getComputedStyle(controls).visibility).toBe("visible");
    expect(boxOf(container).height).toBe(height);
    expect(onError).not.toHaveBeenCalled();
    onError.mockRestore();
    root.unmount();
  });
});

describe("the arrows", () => {
  test("next brings in what did not fit, and previous goes back without leaving any out", async () => {
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    expect([isOff(previous), isOff(next)]).toEqual([true, false]);

    await next.click();
    expect(count().textContent).toBe("3 to 4 of 8");
    await startsAtTheMargin(2);
    await next.click();
    await startsAtTheMargin(4);
    await next.click();
    await atRest();
    expect(count().textContent).toBe("7 to 8 of 8");
    expect([isOff(previous), isOff(next)]).toEqual([false, true]);

    await previous.click();
    await atRest();
    expect(count().textContent).toBe("5 to 6 of 8");
    await previous.click();
    await previous.click();
    await atRest();
    expect(count().textContent).toBe("1 to 2 of 8");
    expect(list().scrollLeft).toBe(0);
  });

  test("a second press during the movement counts from where the first one goes", async () => {
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    (next.element() as HTMLElement).click();
    (next.element() as HTMLElement).click();
    await atRest();
    await startsAtTheMargin(4);
    expect(count().textContent).toBe("5 to 6 of 8");
  });

  test("at the end the arrow keeps its focus and does nothing", async () => {
    await show({ children: blocks(4) });
    await expect.element(next).toBeVisible();
    (next.element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    await atRest();
    expect(isOff(next)).toBe(true);
    const { scrollLeft } = list();
    await userEvent.keyboard("{Enter}");
    await atRest();
    expect(document.activeElement).toBe(next.element());
    expect(list().scrollLeft).toBe(scrollLeft);
  });

  test("slides wider than the place still move one by one", async () => {
    await show({ children: blocks(3, 3000), style: { "--np-carousel-height": "50px" } as CarouselProps["style"] }, 390);
    await expect.poll(() => count().textContent).toBe("1 of 3");
    await next.click();
    await startsAtTheMargin(1, 16);
    expect(count().textContent).toBe("2 of 3");
    await previous.click();
    await startsAtTheMargin(0, 16);
  });

  test("are not there when everything fits, or for one slide", async () => {
    const screen = await show({ children: blocks(2) });
    await expect.poll(() => next.query()).toBeNull();
    await screen.rerender(<Carousel label="Views">{blocks(1)}</Carousel>);
    expect(count()).toBeNull();
  });

  test("come and go with the width of the place and the number of slides", async () => {
    const screen = await show({ children: blocks(3) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 3");
    await page.viewport(1100, 900);
    await expect.element(count()).not.toBeVisible();
    await screen.rerender(<Carousel label="Views">{blocks(5)}</Carousel>);
    await expect.element(next).toBeVisible();
    expect(count().textContent).toBe("1 to 3 of 5");
  });

  test("the count follows a swipe", async () => {
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    list().scrollLeft = 10_000;
    await expect.poll(() => count().textContent).toBe("7 to 8 of 8");
    expect(isOff(next)).toBe(true);
  });

  test.each([0, 16, 30, 60, 100])("a press %ims after the movement arrives still counts", async (wait) => {
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    (next.element() as HTMLElement).click();
    await startsAtTheMargin(2);
    await new Promise((resolve) => setTimeout(resolve, wait));
    (next.element() as HTMLElement).click();
    await startsAtTheMargin(4);
    await atRest();
    expect(count().textContent).toBe("5 to 6 of 8");
  });

  test("a swipe right after a press wins", async () => {
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    (next.element() as HTMLElement).click();
    list().scrollTo({ left: 0, behavior: "instant" });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    expect(isOff(previous)).toBe(true);
  });

  test("the count changes once for each press, also on a slow computer", async () => {
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    const seen: (string | null)[] = [];
    const observer = new MutationObserver(() => seen.push(count().textContent));
    observer.observe(count(), { childList: true, characterData: true, subtree: true });
    onTestFinished(() => observer.disconnect());
    let slowFrames = 3;
    list().addEventListener("scroll", () => {
      if (slowFrames-- <= 0) return;
      const start = performance.now();
      while (performance.now() - start < 180);
    });
    await next.click();
    await atRest();
    await startsAtTheMargin(2);
    expect(new Set(seen)).toEqual(new Set(["3 to 4 of 8"]));
  });

  test("a site written from right to left goes the other way", async () => {
    document.documentElement.dir = "rtl";
    await show({ children: blocks(8) });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 8");
    expect(boxOf(items()[0]!).right).toBeCloseTo(968, 0);
    expect(boxOf(next.element()).left).toBeLessThan(boxOf(previous.element()).left);
    await next.click();
    await expect.poll(() => Math.abs(boxOf(items()[2]!).right - 968)).toBeLessThan(2);
    await atRest();
    expect(count().textContent).toBe("3 to 4 of 8");
    await previous.click();
    await atRest();
    expect(list().scrollLeft).toBe(0);
    expect(count()).toHaveAttribute("dir", "auto");
  });

  test("the count is read out after a press, and not when Tab moves through the slides", async () => {
    await show({ children: teasers(6) });
    await expect.element(next).toBeVisible();
    expect(count()).toHaveAttribute("aria-live", "off");
    (next.element() as HTMLElement).focus();
    await expect.poll(() => count().getAttribute("aria-live")).toBe("polite");
    (page.getByRole("link").elements()[0] as HTMLElement).focus();
    await expect.poll(() => count().getAttribute("aria-live")).toBe("off");
  });

  test("your own state keeps the place", async () => {
    await page.viewport(1000, 900);
    await render(<PageWithState />);
    await next.click();
    await startsAtTheMargin(2);
    await page.getByRole("button", { name: "Saved 0" }).click();
    await expect.element(page.getByRole("button", { name: "Saved 1" })).toBeVisible();
    expect(count().textContent).toBe("3 to 4 of 8");
    await startsAtTheMargin(2);
  });
});

describe("a row", () => {
  test.each([
    ["figures", figures],
    ["teasers", teasers],
  ])("%s hang at one height, keep their shapes, and the next one shows in part", async (_, slides) => {
    await show({ children: slides(4) });
    for (const [index, { width, height }] of pictures().entries()) {
      expect(height).toBeCloseTo(375, 0);
      expect(width / height).toBeCloseTo(art[index]!.width / art[index]!.height, 1);
    }
    expect(boxOf(items()[0]!).width).toBeCloseTo(600, 0);
    expect(pictures()[0]!.left).toBe(32);
    expect(boxOf(list()).width).toBe(1000);
    expect(document.documentElement.scrollWidth).toBe(1000);
  });

  test("on a phone the height is 250px, and a wide picture is never wider than the screen", async () => {
    await show({ children: figures(4) }, 390);
    expect(pictures().every(({ height }) => Math.abs(height - 250) < 1)).toBe(true);
    expect(pictures()[0]).toMatchObject({ left: 16, width: 358 });
    expect(getComputedStyle(list().querySelector("img") as Element).objectFit).toBe("contain");
    expect(document.documentElement.scrollWidth).toBe(390);
  });

  test("the height can be changed", async () => {
    await show({ children: figures(4), style: { "--np-carousel-height": "200px" } as CarouselProps["style"] });
    expect(pictures().every(({ height }) => height === 200)).toBe(true);
  });

  test("a figure without its picture takes no place and is not counted", async () => {
    await show({
      children: [
        ...figures(2),
        <Figure key="lost" caption="Lost">
          <img src="data:image/png;base64,broken" width={900} height={300} alt="" />
        </Figure>,
        ...figures(4).slice(2),
      ],
    });
    await expect.poll(() => count().textContent).toBe("1 to 2 of 4");
    const shown = [...list().children].filter((slide) => boxOf(slide).width > 0).map(boxOf);
    for (const [index, slide] of shown.slice(1).entries()) {
      expect(slide.left - shown[index]!.right).toBeCloseTo(24, 0);
    }
  });

  test("Tab reaches the row, every story with its whole outline, and then the arrows", async () => {
    await show({ children: teasers(4) }, 390);
    await expect.element(next).toBeVisible();
    await pressTab();
    expect(document.activeElement).toBe(list());
    for (const link of page.getByRole("link").elements()) {
      await pressTab();
      expect(document.activeElement).toBe(link);
      await vi.waitFor(() => {
        const { left, right, bottom } = boxOf(link);
        expect(left).toBeGreaterThanOrEqual(6);
        expect(right).toBeLessThanOrEqual(384);
        expect(bottom + 6).toBeLessThanOrEqual(boxOf(list()).bottom);
      });
    }
    await pressTab();
    expect(document.activeElement).toBe(previous.element());
  });

  test("the arrow keys scroll it, and its focus shows", async () => {
    await show({ children: blocks(8) });
    await pressTab();
    expect(document.activeElement).toBe(list());
    expect(getComputedStyle(list()).outlineWidth).toBe("3px");
    await userEvent.keyboard("{ArrowRight>5/}");
    await expect.poll(() => list().scrollLeft).toBeGreaterThan(0);
  });
});

describe("one at a time", () => {
  test("every slide is as wide as the place, and every picture as high as the others", async () => {
    await page.viewport(1000, 900);
    await render(
      <div style={{ width: 600, marginInline: "auto" }}>
        <Carousel label="Views" layout="one">
          {figures(4)}
        </Carousel>
      </div>,
    );
    expect(items().every((item) => boxOf(item).width === 600)).toBe(true);
    expect(pictures().every(({ width, height }) => width === 600 && Math.abs(height - 400) < 1)).toBe(true);
    expect(pictures()[0]!.left).toBe(200);
    await expect.poll(() => count().textContent).toBe("1 of 4");
    await next.click();
    expect(count().textContent).toBe("2 of 4");
    await startsAtTheMargin(1, 200);
  });

  test("a picture is never higher than most of the window", async () => {
    await page.viewport(1000, 500);
    await render(
      <Carousel label="Views" layout="one">
        {figures(2)}
      </Carousel>,
    );
    expect(pictures()[0]!.height).toBeCloseTo(400, 0);
  });

  test("the outline of a linked picture is not cut off", async () => {
    await page.viewport(1000, 900);
    await render(
      <div style={{ padding: 40 }}>
        <Carousel label="Views" layout="one">
          <Figure>
            <a href="#hills">
              <img {...hills} alt="Hills" />
            </a>
          </Figure>
          <p>Two</p>
        </Carousel>
      </div>,
    );
    const link = boxOf(page.getByRole("link").element());
    const place = boxOf(list());
    expect(link.left - place.left).toBeGreaterThanOrEqual(6);
    expect(place.right - link.right).toBeGreaterThanOrEqual(6);
    expect(link.top - place.top).toBeGreaterThanOrEqual(6);
  });
});

test("in an article it is as wide as a picture, and a row runs to the edges", async () => {
  await page.viewport(1440, 900);
  await render(
    <ArticleText>
      <p>Before</p>
      <Figure>
        <img {...hills} width={3000} height={2000} alt="" />
      </Figure>
      <Carousel label="One" layout="one">
        {figures(3)}
      </Carousel>
      <Carousel label="Row">{figures(6)}</Carousel>
    </ArticleText>,
  );
  const one = boxOf(page.getByRole("group", { name: "One" }).element());
  const row = boxOf(page.getByRole("group", { name: "Row" }).element());
  const figure = boxOf(document.querySelector(".np-article-text-content > .np-figure") as Element);
  expect([one.left, one.width]).toEqual([figure.left, figure.width]);
  expect([row.left, row.width]).toEqual([0, 1440]);
  expect(document.documentElement.scrollWidth).toBe(1440);
});

test("long words stay in 320px with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await show(
    {
      children: teasers(3),
      countText: ({ first, total }) => `Donaudampfschifffahrtsgesellschaftskapitän ${first} von ${total}`,
    },
    320,
  );
  await expect.poll(() => count().textContent).toContain("1 von 3");
  expect(document.documentElement.scrollWidth).toBe(320);
  expect(count().scrollWidth).toBeLessThanOrEqual(count().clientWidth);
  expect(boxOf(count()).top).toBeGreaterThanOrEqual(boxOf(next.element()).bottom);
  expect(boxOf(count()).left).toBe(boxOf(previous.element()).left);
  expect(boxOf(count()).width).toBeGreaterThan(200);
});

test("a slide is no wider than its place with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await show({ children: teasers(3) }, 320);
  await expect.poll(() => count().textContent).toBe("1 of 3");
  for (const slide of document.querySelectorAll(".np-carousel-list > li")) {
    expect(boxOf(slide).width).toBeLessThanOrEqual(256);
  }
});

test("the count stands beside the arrows on a phone", async () => {
  await show({ children: teasers(6) }, 320);
  await expect.poll(() => count().textContent).toBe("1 of 6");
  expect(boxOf(count()).left).toBeCloseTo(boxOf(next.element()).right + 16, 0);
  expect(boxOf(count()).top).toBeLessThan(boxOf(next.element()).bottom);
});
