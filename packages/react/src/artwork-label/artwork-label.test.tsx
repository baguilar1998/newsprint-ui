import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Button } from "../button/index.ts";
import { Text } from "../text/index.ts";
import AnotherLanguage from "./examples/another-language.tsx";
import { ArtworkLabel } from "./index.ts";

const drawingOf = (size: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" ${size}><path fill="#f3a36d" d="M0 0h9999v9999H0z"/></svg>`)}`;

const pictureOf = (width: number, height: number) => (
  <img src={drawingOf(`width="${width}" height="${height}"`)} width={width} height={height} alt="Apples" />
);

const missing = <img src="data:image/png;base64,AAAA" width={900} height={600} alt="Apples" />;

const place = (width: number, children: ReactNode) => (
  <div data-testid="place" style={{ width }}>
    {children}
  </div>
);

const find = (name: string) => document.querySelector<HTMLElement>(`.np-artwork-label-${name}`)!;
const boxOf = (name: string) => find(name).getBoundingClientRect();
const image = () => page.getByRole("img").element().getBoundingClientRect();

async function loaded() {
  await Promise.all([...document.images].map((picture) => picture.decode()));
}

describe("the words", () => {
  test("nothing empty is drawn when only the title is given", async () => {
    await render(<ArtworkLabel title="Apples" />);
    await expect.element(page.getByRole("heading", { level: 1, name: "Apples" })).toBeVisible();
    expect(find("card").childElementCount).toBe(1);
    expect(find("picture")).toBeNull();
    const { paddingTop, paddingBottom } = getComputedStyle(find("wall"));
    const space = Number.parseFloat(paddingTop) + Number.parseFloat(paddingBottom);
    expect(boxOf("wall").height).toBeCloseTo(boxOf("card").height + space, 0);
  });

  test("an empty list of paragraphs or buttons leaves no gap", async () => {
    await render(
      <ArtworkLabel title="Apples" actions={[]}>
        {[]}
      </ArtworkLabel>,
    );
    expect(boxOf("card").height).toBe(page.getByRole("heading").element().getBoundingClientRect().height);
  });

  test("the level changes the outline of the page and not the size", async () => {
    await render(
      <>
        <ArtworkLabel title="Apples" />
        <ArtworkLabel title="Pears" level={4} />
      </>,
    );
    const sizes = [
      page.getByRole("heading", { level: 1, name: "Apples" }),
      page.getByRole("heading", { level: 4, name: "Pears" }),
    ].map((heading) => getComputedStyle(heading.element()).fontSize);
    expect(sizes).toEqual(["32px", "32px"]);
  });

  test("a title can hold words in another language", async () => {
    await render(<AnotherLanguage />);
    await expect.element(page.getByRole("heading", { name: "Les Pommes (Apples)" })).toBeVisible();
    expect(page.getByText("Les Pommes").element().getAttribute("lang")).toBe("fr");
  });

  test("the details sit close under the artist", async () => {
    await render(<ArtworkLabel title="Apples" artist="Paul Cézanne" artistDetails="French, 1839–1906" />);
    expect(boxOf("artist-details").top - boxOf("artist").bottom).toBeCloseTo(4, 0);
    expect(getComputedStyle(find("artist")).fontWeight).toBe("600");
  });

  test("plain paragraphs and Text look the same, 12px apart", async () => {
    await render(
      <ArtworkLabel title="Apples">
        <p>He left out the table.</p>
        <Text>He left out the room.</Text>
        <p>He left out the time of day.</p>
      </ArtworkLabel>,
    );
    const paragraphs = [...find("text").children];
    const looks = paragraphs.map((paragraph) => {
      const { fontFamily, fontSize, lineHeight, color } = getComputedStyle(paragraph);
      return { fontFamily, fontSize, lineHeight, color };
    });
    expect(looks[0]).toEqual(looks[1]);
    const [first, second, third] = paragraphs.map((paragraph) => paragraph.getBoundingClientRect());
    expect(second!.top - first!.bottom).toBeCloseTo(12, 0);
    expect(third!.top - second!.bottom).toBeCloseTo(12, 0);
  });

  test("words with emphasis in them stay one line of text", async () => {
    await render(
      <ArtworkLabel title="Apples">
        Shown once, in <i>Still Lifes</i>, in 1907.
      </ArtworkLabel>,
    );
    expect(boxOf("text").height).toBeLessThan(40);
  });

  test("nothing sticks out on a narrow phone with large text", async () => {
    const word = "Donaudampfschifffahrtsgesellschaftskapitänsmütze";
    await render(
      place(
        288,
        <ArtworkLabel
          style={{ "--np-text-base": "2.125rem", "--np-text-heading": "4rem", "--np-text-reading": "2.5rem" } as object}
          title={word}
          artist={<a href="#artist">{word}</a>}
          artistDetails={word}
          picture={pictureOf(900, 600)}
          actions={<Button>{word}</Button>}
        >
          <p>{word}</p>
        </ArtworkLabel>,
      ),
    );
    const card = find("card");
    expect(page.getByTestId("place").element().scrollWidth).toBeLessThanOrEqual(288);
    expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
  });
});

describe("the picture", () => {
  test("hangs in 8 columns with the label in 4, both at the bottom", async () => {
    await page.viewport(1440, 1000);
    await render(place(1440, <ArtworkLabel title="Apples" picture={pictureOf(1800, 1200)} />));
    await loaded();
    expect(boxOf("picture").left).toBeCloseTo(32, 0);
    expect(boxOf("picture").width).toBeCloseTo((1376 - 11 * 24) * (8 / 12) + 7 * 24, 0);
    expect(boxOf("card").right).toBeCloseTo(1440 - 32, 0);
    expect(boxOf("card").bottom).toBeCloseTo(boxOf("picture").bottom, 0);
    expect(boxOf("wall").bottom - boxOf("picture").bottom).toBeCloseTo(48, 0);
    expect(boxOf("wall").width).toBe(1440);
  });

  test("on a phone the label goes under it", async () => {
    await page.viewport(390, 844);
    await render(place(390, <ArtworkLabel title="Apples" picture={pictureOf(900, 600)} />));
    await loaded();
    expect(image()).toMatchObject({ left: 16, width: 358, top: boxOf("wall").top + 24 });
    expect(boxOf("card")).toMatchObject({ left: 16, width: 358 });
    expect(boxOf("card").top - boxOf("picture").bottom).toBeCloseTo(16, 0);
    expect(boxOf("wall").bottom - boxOf("card").bottom).toBeCloseTo(16, 0);
  });

  test.each([
    ["wide", 3000, 300],
    ["tall", 600, 3000],
  ])("a very %s one is shown whole, and at most 800px high", async (_, width, height) => {
    await page.viewport(1440, 1000);
    await render(place(1440, <ArtworkLabel title="Apples" picture={pictureOf(width, height)} />));
    await loaded();
    const { width: shownWidth, height: shownHeight, left, right } = image();
    expect(shownHeight).toBeLessThanOrEqual(800);
    expect(shownWidth).toBeLessThanOrEqual(boxOf("picture").width);
    expect(getComputedStyle(page.getByRole("img").element()).objectFit).toBe("contain");
    expect((left + right) / 2).toBeCloseTo((boxOf("picture").left + boxOf("picture").right) / 2, 0);
  });

  test("a small one keeps its size, in the middle", async () => {
    await page.viewport(1440, 1000);
    await render(place(1440, <ArtworkLabel title="Apples" picture={pictureOf(240, 160)} />));
    await loaded();
    expect(image()).toMatchObject({ width: 240, height: 160 });
    expect(image().left).toBeCloseTo((boxOf("picture").left + boxOf("picture").right) / 2 - 120, 0);
  });

  test("its width and height keep its place, so the page does not jump while it loads", async () => {
    await page.viewport(1440, 1000);
    const drawing = <img src={drawingOf('width="900" height="600"')} width={300} height={200} alt="Apples" />;
    await render(place(1440, <ArtworkLabel title="Apples" picture={drawing} />));
    expect(image()).toMatchObject({ width: 300, height: 200 });
    await loaded();
    expect(image()).toMatchObject({ width: 300, height: 200 });
  });

  test("when it does not load, the label takes its place without the wall", async () => {
    await page.viewport(1440, 1000);
    const label = (picture?: ReactNode) => (
      <ArtworkLabel title="Apples" artist="Paul Cézanne" picture={picture}>
        <p>He left out the table.</p>
      </ArtworkLabel>
    );
    const { rerender } = await render(place(1440, label(missing)));
    await expect.poll(() => boxOf("picture").height).toBe(0);
    const closed = { card: boxOf("card").toJSON(), wall: boxOf("wall").toJSON() };
    const color = getComputedStyle(find("wall")).backgroundColor;
    await rerender(place(1440, label()));
    expect({ card: boxOf("card").toJSON(), wall: boxOf("wall").toJSON() }).toEqual(closed);
    expect(color).toBe("rgb(255, 255, 255)");
    expect(getComputedStyle(find("wall")).backgroundColor).toBe(color);
  });

  test("a drawing without a size of its own is not missing", async () => {
    await render(<ArtworkLabel title="Apples" picture={<img src={drawingOf('viewBox="0 0 9 6"')} alt="Apples" />} />);
    await loaded();
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(find("picture").hidden).toBe(false);
  });

  test("a link around it is the size of the picture, and shows focus", async () => {
    await page.viewport(1440, 1000);
    await render(place(1440, <ArtworkLabel title="Apples" picture={<a href="#large">{pictureOf(300, 200)}</a>} />));
    await loaded();
    const link = page.getByRole("link", { name: "Apples" });
    expect(link.element().getBoundingClientRect()).toMatchObject({ width: 300, height: 200 });
    await pressTab();
    await expect.element(link).toHaveFocus();
    expect(getComputedStyle(link.element())).toMatchObject({ outlineWidth: "3px", outlineOffset: "3px" });
  });

  test("a button around it has no look of its own, and works with the keyboard", async () => {
    const onClick = vi.fn();
    await render(
      <ArtworkLabel
        title="Apples"
        picture={
          <button type="button" onClick={onClick}>
            {pictureOf(20, 20)}
          </button>
        }
      />,
    );
    await loaded();
    const button = page.getByRole("button", { name: "Apples" });
    expect(getComputedStyle(button.element())).toMatchObject({ borderTopWidth: "0px", paddingLeft: "0px" });
    expect(button.element().getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await pressTab();
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("colour", () => {
  test("a block around it never colours the wall or the label", async () => {
    const label = <ArtworkLabel title="Apples" artistDetails="French" picture={pictureOf(300, 200)} />;
    const colors = () => ["wall", "card"].map((name) => getComputedStyle(find(name)).backgroundColor);
    const { rerender } = await render(<div>{label}</div>);
    const onThePage = colors();
    const soft = getComputedStyle(find("artist-details")).color;
    expect(onThePage).toEqual(["rgb(236, 235, 231)", "rgb(255, 255, 255)"]);
    await rerender(<div data-np-block="blue">{label}</div>);
    expect(colors()).toEqual(onThePage);
    expect(getComputedStyle(find("artist-details")).color).toBe(soft);
  });

  test("it follows a dark page", async () => {
    await render(
      <div data-np-scheme="dark">
        <ArtworkLabel title="Apples" picture={pictureOf(300, 200)} />
      </div>,
    );
    expect(getComputedStyle(find("wall")).backgroundColor).toBe("rgb(34, 34, 33)");
    expect(getComputedStyle(find("card")).backgroundColor).toBe("rgb(18, 18, 18)");
  });
});

describe("the artist's link", () => {
  const label = <ArtworkLabel title="Apples" artist={<a href="#artist">Li</a>} artistDetails="Chinese" />;

  test("can be touched in an area of 44 by 44px", async () => {
    await render(label);
    const link = page.getByRole("link").element();
    const { left, right, top, bottom, width } = link.getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(44);
    const middle = (top + bottom) / 2;
    for (const y of [middle - 21, middle + 21]) {
      expect(document.elementFromPoint((left + right) / 2, y)).toBe(link);
    }
  });

  test("is underlined, and keeps a thicker line with hover and focus together", async () => {
    await render(label);
    const link = page.getByRole("link");
    expect(getComputedStyle(link.element()).textDecorationThickness).toBe("1px");
    await pressTab();
    await userEvent.hover(link);
    const style = getComputedStyle(link.element());
    expect(style.textDecorationThickness).toBe("2px");
    expect(style.outlineWidth).toBe("3px");
  });
});

describe("server HTML", () => {
  const app = (picture: ReactNode) => (
    <ArtworkLabel title="Apples" artist="Paul Cézanne" picture={picture} actions={<Button>Save</Button>}>
      <p>He left out the table.</p>
    </ArtworkLabel>
  );

  test("holds the picture and every word", () => {
    const html = renderToStaticMarkup(app(pictureOf(300, 200)));
    for (const words of ['alt="Apples"', "<h1", "Paul Cézanne", "He left out the table.", "Save"]) {
      expect(html).toContain(words);
    }
    expect(html).not.toContain("hidden");
  });

  test("a picture that failed before React started still closes its place", async () => {
    const report = vi.spyOn(console, "error");
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(app(missing));
    await expect.poll(() => container.querySelector("img")!.complete).toBe(true);
    const fromServer = find("card");
    const root = hydrateRoot(container, app(missing), { onRecoverableError: (error) => console.error(error) });
    await expect.poll(() => find("picture").hidden).toBe(true);
    expect(find("card")).toBe(fromServer);
    expect(report).not.toHaveBeenCalled();
    report.mockRestore();
    root.unmount();
    container.remove();
  });
});
