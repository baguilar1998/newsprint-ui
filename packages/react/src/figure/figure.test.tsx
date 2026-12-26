import { type ComponentProps, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, onTestFinished, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { SearchIcon } from "../icons/index.ts";
import { Figure } from "./index.ts";

const picture = (width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="M0 0h${width}v${height}H0z"/></svg>`,
  )}`;
const broken = "data:image/png;base64,broken";

const Picture = (props: ComponentProps<"img">) => <img src={picture(800, 400)} alt="A wave." {...props} />;

const figure = () => document.querySelector<HTMLElement>(".np-figure")!;
const boxOf = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
const loaded = () =>
  expect.poll(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0)).toBe(true);
const isShown = () => expect.poll(() => figure().getBoundingClientRect().height).toBeGreaterThan(0);
const isClosed = () => expect.poll(() => figure().getBoundingClientRect().height).toBe(0);

afterEach(async () => {
  document.documentElement.style.fontSize = "";
  await page.viewport(414, 896);
});

describe("caption", () => {
  test("says what it is and then who made it, and names the figure", async () => {
    await render(
      <Figure caption="The great wave." credit="Hokusai">
        <Picture />
      </Figure>,
    );
    await loaded();
    expect(document.querySelector("figcaption")!.textContent).toBe("The great wave. Hokusai");
    await expect.element(page.getByRole("figure", { name: "The great wave. Hokusai" })).toBeVisible();
  });

  test.each([
    ["only a caption", { caption: "The great wave." }, "The great wave."],
    ["only a credit", { credit: "Hokusai" }, "Hokusai"],
  ])("works with %s", async (_, words, text) => {
    await render(
      <Figure {...words}>
        <Picture />
      </Figure>,
    );
    expect(document.querySelector("figcaption")).toHaveTextContent(text);
    expect(document.querySelectorAll("figcaption *:empty")).toHaveLength(0);
  });

  test("leaves nothing below the picture when there are no words", async () => {
    await render(
      <Figure>
        <Picture />
      </Figure>,
    );
    await loaded();
    expect(document.querySelector("figcaption")).toBeNull();
    expect(boxOf(".np-figure").height).toBe(boxOf("img").height);
  });

  test("sits 12px below the picture and is never wider than 640px", async () => {
    await page.viewport(1200, 896);
    await render(
      <Figure caption={"A long story about a wave. ".repeat(10)}>
        <Picture src={picture(1000, 100)} />
      </Figure>,
    );
    await loaded();
    expect(boxOf("figcaption").top - boxOf("img").bottom).toBeCloseTo(12, 0);
    expect(boxOf("figcaption").width).toBe(640);
  });

  test("links are underlined and can be reached with the keyboard", async () => {
    await render(
      <Figure caption={<a href="#wave">The great wave</a>}>
        <Picture />
      </Figure>,
    );
    const link = page.getByRole("link", { name: "The great wave" });
    expect(getComputedStyle(link.element())).toMatchObject({
      textDecorationLine: "underline",
      color: "rgb(91, 91, 88)",
    });
    await pressTab();
    await expect.element(link).toHaveFocus();
    expect(getComputedStyle(link.element())).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
  });

  test("a focused link keeps its line under the mouse", async () => {
    await render(
      <Figure caption={<a href="#wave">The great wave</a>}>
        <Picture />
      </Figure>,
    );
    const link = page.getByRole("link");
    await pressTab();
    await link.hover();
    expect(getComputedStyle(link.element())).toMatchObject({ outlineWidth: "3px", textDecorationThickness: "2px" });
  });
});

describe("missing picture", () => {
  const gap = { display: "grid", gap: 40 };
  const story = (children: React.ReactNode) => (
    <div style={gap}>
      <p style={{ margin: 0 }}>Before</p>
      <Figure caption="The great wave.">{children}</Figure>
      <p style={{ margin: 0 }}>After</p>
    </div>
  );
  const distance = () => {
    const [before, after] = [...document.querySelectorAll("p")].map((words) => words.getBoundingClientRect());
    return after!.top - before!.bottom;
  };

  test("closes with its caption, and leaves one gap between its neighbours", async () => {
    await render(story(<Picture src={broken} />));
    await isClosed();
    expect(distance()).toBe(40);
    await expect.element(page.getByText("The great wave.")).not.toBeVisible();
    await expect.element(page.getByRole("figure")).not.toBeInTheDocument();
  });

  test("closes when the picture failed before React started", async () => {
    const app = story(<Picture src={broken} />);
    const container = document.body.appendChild(document.createElement("div"));
    onTestFinished(() => container.remove());
    container.innerHTML = renderToString(app);
    const image = container.querySelector("img")!;
    await expect.poll(() => image.complete).toBe(true);
    await isShown();
    const onError = vi.spyOn(console, "error");
    const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
    onTestFinished(() => {
      root.unmount();
      onError.mockRestore();
    });
    await isClosed();
    expect(onError).not.toHaveBeenCalled();
  });

  test("comes back when the picture changes to one that loads, and closes again", async () => {
    const { rerender } = await render(story(<Picture src={broken} />), { wrapper: StrictMode });
    await isClosed();
    await rerender(story(<Picture />));
    await isShown();
    await rerender(story(<Picture src={broken} />));
    await isClosed();
  });

  test("comes back for a new picture that waits until it is on the screen", async () => {
    const { rerender } = await render(story(<Picture key="1" src={broken} />));
    await isClosed();
    const url = URL.createObjectURL(
      new Blob([decodeURIComponent(picture(80, 40).split(",")[1]!)], { type: "image/svg+xml" }),
    );
    await rerender(story(<Picture key="2" loading="lazy" src={url} />));
    await isShown();
    await loaded();
  });

  test("comes back when something else takes the picture's place", async () => {
    const { rerender } = await render(story(<Picture src={broken} />));
    await isClosed();
    await rerender(
      story(
        <svg viewBox="0 0 2 1" aria-hidden="true">
          <path d="M0 0h2v1H0z" />
        </svg>,
      ),
    );
    await isShown();
  });

  test("closes for a picture with only a srcset", async () => {
    await render(story(<Picture src={undefined} srcSet={`${broken} 1x`} />));
    await isClosed();
  });

  test("closes for a picture element whose sources are all missing", async () => {
    await render(
      story(
        <picture>
          <source srcSet={`${broken} 1x`} />
          <Picture src={broken} />
        </picture>,
      ),
    );
    await isClosed();
  });

  test("a missing icon in the caption does not close it", async () => {
    await render(
      <Figure caption={<img src={broken} alt="Museum" />}>
        <svg viewBox="0 0 2 1" aria-hidden="true" />
      </Figure>,
    );
    await expect.poll(() => document.querySelector("img")!.complete).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(figure().hidden).toBe(false);
  });

  test("shows nothing when there is no picture to show, also in the server's HTML", async () => {
    expect(renderToString(<Figure caption="The great wave.">{null}</Figure>)).toContain("hidden");
    await render(story(null));
    expect(distance()).toBe(40);
  });
});

describe("column", () => {
  test("shrinks to fit and keeps its shape", async () => {
    await render(
      <div style={{ width: 300 }}>
        <Figure>
          <Picture width={800} height={400} />
        </Figure>
      </div>,
    );
    await loaded();
    expect(boxOf("img")).toMatchObject({ width: 300, height: 150 });
  });

  test("does not enlarge a small picture", async () => {
    await render(
      <div style={{ width: 300 }}>
        <Figure caption="Small.">
          <Picture src={picture(90, 60)} />
        </Figure>
      </div>,
    );
    await loaded();
    expect(boxOf("img")).toMatchObject({ width: 90, height: 60 });
    expect(boxOf("figcaption").left).toBe(boxOf("img").left);
  });

  test("keeps the place of a picture that has not loaded yet", async () => {
    await render(
      <div style={{ width: 300, marginTop: 20000 }}>
        <Figure>
          <Picture src="/later.jpg" loading="lazy" width={800} height={400} />
        </Figure>
      </div>,
    );
    expect(document.images[0]!.naturalWidth).toBe(0);
    expect(boxOf("img").height).toBe(150);
  });

  test("a video and a drawing also fit", async () => {
    await render(
      <div style={{ width: 300 }}>
        <Figure>
          <video width={800} height={400} muted />
          <svg viewBox="0 0 800 400" width={800} height={400} aria-hidden="true" />
        </Figure>
      </div>,
    );
    expect(boxOf("video")).toMatchObject({ width: 300, height: 150 });
    expect(boxOf("svg")).toMatchObject({ width: 300, height: 150 });
  });

  test("a drawing in a link leaves no gap below it", async () => {
    await render(
      <Figure>
        <a href="#wave">
          <svg viewBox="0 0 2 1" role="img" aria-label="A wave." />
        </a>
      </Figure>,
    );
    expect(boxOf("a").height).toBeCloseTo(boxOf("svg").height, 1);
  });

  test("an icon keeps its size", async () => {
    await render(
      <Figure width="full">
        <a href="#wave">
          <Picture />
          <SearchIcon />
        </a>
      </Figure>,
    );
    expect(boxOf("svg").width).toBeLessThan(30);
  });

  test("a picture that is a link has one focus outline around all of it", async () => {
    await render(
      <div style={{ width: 300 }}>
        <Figure>
          <a href="#wave">
            <Picture />
          </a>
        </Figure>
      </div>,
    );
    await loaded();
    await pressTab();
    expect(getComputedStyle(page.getByRole("link").element())).toMatchObject({
      outlineWidth: "3px",
      outlineOffset: "3px",
    });
    expect(boxOf("a")).toMatchObject({ width: 300, height: 150 });
  });
});

describe("full", () => {
  const full = (width: number, props?: ComponentProps<typeof Figure>) => (
    <div style={{ width }}>
      <Figure width="full" caption="The great wave." credit="Hokusai" {...props}>
        <Picture src={picture(400, 400)} />
      </Figure>
    </div>
  );

  test("fills its place, and is cropped at 780px", async () => {
    await page.viewport(1440, 896);
    await render(full(1440));
    await loaded();
    expect(boxOf("img")).toMatchObject({ left: boxOf(".np-figure").left, width: 1440, height: 780 });
    expect(getComputedStyle(document.images[0]!).objectFit).toBe("cover");
  });

  test("its caption sits in columns 5 to 10", async () => {
    await page.viewport(1440, 896);
    await render(full(1000, { caption: "A long story about a wave. ".repeat(10) }));
    const column = (1000 - 2 * 32 - 11 * 24) / 12;
    const words = boxOf("figcaption > *");
    expect(words.left - boxOf(".np-figure").left).toBeCloseTo(32 + 4 * (column + 24), 0);
    expect(words.width).toBeCloseTo(6 * column + 5 * 24, 0);
  });

  test("its caption fills a narrow place, with the page margin on both sides", async () => {
    await page.viewport(1440, 896);
    await render(full(390, { caption: "A long story about a wave. ".repeat(10) }));
    const words = boxOf("figcaption > *");
    expect(words.left - boxOf(".np-figure").left).toBe(32);
    expect(words.width).toBeCloseTo(390 - 64, 0);
  });

  test("the focus outline of a link stays inside the screen", async () => {
    await render(
      <Figure width="full">
        <a href="#wave">
          <Picture />
        </a>
      </Figure>,
    );
    await pressTab();
    expect(getComputedStyle(page.getByRole("link").element()).outlineOffset).toBe("-3px");
    expect(getComputedStyle(document.images[0]!)).toMatchObject({
      outlineColor: "rgb(255, 255, 255)",
      outlineOffset: "-6px",
    });
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(91, 91, 88)"],
    ["default", "dark", "rgb(171, 170, 165)"],
    ["bevy", "light", "rgb(92, 93, 98)"],
    ["bevy", "dark", "rgb(171, 173, 179)"],
  ])("%s theme, %s", async (theme, scheme, soft) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Figure caption="The great wave.">
          <Picture />
        </Figure>
      </div>,
    );
    expect(getComputedStyle(document.querySelector("figcaption")!).color).toBe(soft);
  });

  test("on a block the caption uses the block's text colour, also in dark", async () => {
    await render(
      <div data-np-scheme="dark">
        <div data-np-block="blue">
          <Figure caption="The great wave.">
            <Picture />
          </Figure>
        </div>
      </div>,
    );
    expect(getComputedStyle(document.querySelector("figcaption")!).color).toBe("rgb(23, 23, 23)");
  });

  test.each(["column", "full"] as const)("long words wrap with text twice as large, in %s", async (width) => {
    document.documentElement.style.fontSize = "200%";
    await render(
      <div style={{ width: 288 }}>
        <Figure
          width={width}
          caption="Donaudampfschifffahrtsgesellschaftskapitänswitwe"
          credit="Österreichisches Museumsarchiv"
        >
          <Picture />
        </Figure>
      </div>,
    );
    expect(figure().scrollWidth).toBeLessThanOrEqual(288);
    expect(document.querySelector("figcaption")!.scrollWidth).toBeLessThanOrEqual(288);
  });
});

describe("your own parts", () => {
  test("gives the element to a ref, and takes it back", async () => {
    const ref = vi.fn();
    const { rerender, unmount } = await render(
      <Figure ref={ref}>
        <Picture />
      </Figure>,
    );
    const element = figure();
    await rerender(
      <Figure ref={ref} caption="New words.">
        <Picture />
      </Figure>,
    );
    expect(ref.mock.calls).toEqual([[element]]);
    await unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });

  test("can be hidden by the site", async () => {
    await render(
      <Figure hidden>
        <Picture />
      </Figure>,
    );
    await loaded();
    expect(figure().getBoundingClientRect().height).toBe(0);
  });

  test("a site's own CSS wins", async () => {
    await render(
      <>
        <style>{"figcaption { color: rgb(1, 2, 3) } .np-figure-credit { display: block }"}</style>
        <Figure caption="The great wave." credit="Hokusai">
          <Picture />
        </Figure>
      </>,
    );
    expect(getComputedStyle(document.querySelector("figcaption")!).color).toBe("rgb(1, 2, 3)");
    expect(getComputedStyle(page.getByText("Hokusai", { exact: true }).element()).display).toBe("block");
  });
});
