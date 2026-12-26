import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { page, server } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { StoryLabel } from "../story-label/index.ts";
import { Text } from "../text/index.ts";
import { ArticleHeader } from "./index.ts";

const wide = () => page.viewport(1440, 900);
const phone = () => page.viewport(390, 900);

beforeEach(() => page.viewport(414, 896));
afterEach(() => {
  document.documentElement.style.fontSize = "";
});

const find = (selector: string) => {
  const element = document.querySelector(selector);
  if (!element) throw new Error(`There is no ${selector}`);
  return element;
};
const header = () => find(".np-article-header");
const title = () => page.getByRole("heading", { level: 1 }).element();
const box = (element: Element) => element.getBoundingClientRect();
const fontSize = (element: Element) => Number.parseFloat(getComputedStyle(element).fontSize);

const words = (length: number) =>
  "word "
    .repeat(length)
    .slice(0, length - 1)
    .concat("s");

const Nothing = () => null;

function Full({ block }: { block?: string }) {
  return (
    <ArticleHeader
      block={block}
      label={<StoryLabel>Printmaking</StoryLabel>}
      title="The blue that came from Berlin"
      summary="Its colour began as an accident."
    >
      <Text size="base">By Ines Calloway</Text>
      <Button>Save</Button>
      <Button>Share</Button>
    </ArticleHeader>
  );
}

describe("content", () => {
  test("the title is the only heading, after the label and before the summary", async () => {
    await render(<Full />);
    expect(page.getByRole("heading").elements()).toHaveLength(1);
    await expect.element(page.getByRole("heading", { level: 1, name: "The blue that came from Berlin" })).toBeVisible();
    expect(Array.from(find(".np-article-header > .np-grid").children, (part) => part.textContent)).toEqual([
      "Printmaking",
      "The blue that came from Berlin",
      "Its colour began as an accident.",
      "By Ines CallowaySaveShare",
    ]);
  });

  test("only a title makes only a title", () => {
    expect(renderToStaticMarkup(<ArticleHeader title="Slow Looms" />)).toBe(
      '<header class="np-article-header np-layout"><div class="np-grid">' +
        '<h1 class="np-heading np-heading-title">Slow Looms</h1></div></header>',
    );
  });

  test("details that turn out empty leave no gap", async () => {
    await render(
      <>
        <ArticleHeader id="plain" title="Slow Looms" />
        <ArticleHeader id="empty" title="Slow Looms" label={<Nothing />} summary={[null, false]}>
          {false}
          <Nothing />
        </ArticleHeader>
      </>,
    );
    expect(box(find("#empty")).height).toBe(box(find("#plain")).height);
  });
});

describe("a long title is set smaller", () => {
  test.each<[string, ReactNode, string]>([
    ["45 characters", words(45), "title"],
    ["46 characters", words(46), "lead"],
    ["a number", 1893, "title"],
    [
      "a short title with a work's name",
      <>
        Inside <i>The Horse Fair</i>
      </>,
      "title",
    ],
    [
      "a long title with a work's name",
      <>
        What the horses of Paris taught us about <i>The Horse Fair</i>
      </>,
      "lead",
    ],
  ])("%s", async (_, words, size) => {
    await render(<ArticleHeader title={words} />);
    expect(title()).toHaveClass(`np-heading-${size}`);
  });
});

describe("layout", () => {
  test("on a wide screen, the title starts at column 1 and the rest at column 5", async () => {
    await wide();
    await render(<Full block="blue" />);
    const width = document.documentElement.clientWidth;
    const column = (width - 64 - 11 * 24) / 12;
    const start = (number: number) => 32 + (number - 1) * (column + 24);

    expect(box(header()).left).toBe(0);
    expect(box(header()).width).toBe(width);
    expect(box(find(".np-article-header-label")).left).toBeCloseTo(32, 0);
    expect(box(title()).left).toBeCloseTo(32, 0);
    expect(box(title()).right).toBeCloseTo(start(12) - 24, 0);
    for (const part of [".np-article-header-summary", ".np-article-header-details"]) {
      expect(box(find(part)).left).toBeCloseTo(start(5), 0);
      expect(box(find(part)).right).toBeLessThanOrEqual(start(11) - 24 + 1);
    }

    expect(box(find(".np-article-header-label")).top - box(header()).top).toBeCloseTo(48, 0);
    expect(box(find(".np-article-header-summary")).top - box(title()).bottom).toBeCloseTo(24, 0);
    expect(box(header()).bottom - box(find(".np-article-header-details")).bottom).toBeCloseTo(32, 0);
  });

  test("on a phone, everything is one column", async () => {
    await phone();
    await render(<Full />);
    for (const part of find(".np-article-header > .np-grid").children) {
      expect(box(part).left).toBeCloseTo(16, 0);
    }
    expect(box(title()).right).toBeCloseTo(document.documentElement.clientWidth - 16, 0);
    expect(box(find(".np-article-header-label")).top - box(header()).top).toBeCloseTo(24, 0);
    expect(box(find(".np-article-header-summary")).top - box(title()).bottom).toBeCloseTo(16, 0);
    expect(box(header()).bottom - box(find(".np-article-header-details")).bottom).toBeCloseTo(24, 0);
  });

  test("a narrow place in a wide window looks like a phone", async () => {
    await wide();
    await render(
      <div style={{ width: 400 }}>
        <ArticleHeader title="Slow Looms" summary="Three weavers." />
        <ArticleHeader id="long" title={words(60)} />
      </div>,
    );
    expect(fontSize(find("h1"))).toBe(44);
    expect(fontSize(find("#long h1"))).toBe(40);
    expect(box(find(".np-article-header-summary")).left).toBeCloseTo(box(find("h1")).left, 0);
  });

  test("a theme's own title size is kept, unless the place is narrow and the window is not", async () => {
    const themed = (
      <div style={{ "--np-text-title": "80px", width: 388 } as object}>
        <ArticleHeader title="Slow Looms" />
      </div>
    );
    await phone();
    await render(themed);
    expect(fontSize(title())).toBe(80);
    await wide();
    expect(fontSize(title())).toBe(44);
  });

  test.each([390, 768, 1440])("buttons sit in one row under the words, at %ipx", async (width) => {
    await page.viewport(width, 900);
    await render(<Full />);
    const button = (name: string) => box(page.getByRole("button", { name }).element());
    const save = button("Save");
    const share = button("Share");
    expect(save.top).toBe(share.top);
    expect(share.left - save.right).toBeCloseTo(8, 0);
    expect(save.top).toBeGreaterThan(box(page.getByText("By Ines Calloway").element()).bottom);
  });

  test("from right to left, the columns turn around", async () => {
    await wide();
    await render(
      <div dir="rtl">
        <ArticleHeader title="الأزرق" summary="حكاية لون" />
      </div>,
    );
    const right = document.documentElement.clientWidth - 32;
    expect(box(title()).right).toBeCloseTo(right, 0);
    expect(box(find(".np-article-header-summary")).right).toBeLessThan(right - 300);
  });
});

describe("long words", () => {
  test.each([288, 320])("fit in %ipx, also with text twice as large", async (width) => {
    await page.viewport(width, 900);
    await render(
      <ArticleHeader
        lang="de"
        block="green"
        label={<StoryLabel>Kunstgewerbemuseumsdirektorinnen</StoryLabel>}
        title="Kunstgewerbemuseumsdirektorinnen"
        summary="Textilrestaurierungswerkstättenverzeichnis"
      >
        <Text size="base">Leutheusserschnarrenbergerhohenstaufen</Text>
        <Button>Ausstellungsankündigungen</Button>
      </ArticleHeader>,
    );
    for (const size of ["", "200%"]) {
      document.documentElement.style.fontSize = size;
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(document.documentElement.clientWidth);
      for (const part of find(".np-article-header > .np-grid").children) {
        expect(part.scrollWidth).toBeLessThanOrEqual(Math.ceil(box(part).width) + 1);
      }
    }
  });

  test("only narrow places use hyphens, and never Safari", async () => {
    await render(<ArticleHeader title="Kunstgewerbemuseum" />);
    expect(getComputedStyle(title()).hyphens).toBe(server.browser === "webkit" ? "manual" : "auto");
    await wide();
    expect(getComputedStyle(title()).hyphens).toBe("manual");
  });
});

describe("colour", () => {
  test.each([
    ["light", "rgb(23, 23, 23)"],
    ["dark", "rgb(242, 241, 238)"],
  ])("without a block, it stays on the page, %s", async (scheme, ink) => {
    await render(
      <div data-np-scheme={scheme}>
        <Full />
      </div>,
    );
    expect(getComputedStyle(header()).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    for (const part of ["h1", ".np-article-header-summary", ".np-article-header-details"]) {
      expect(getComputedStyle(find(part)).color).toBe(ink);
    }
  });

  test.each([
    ["default", "light", "blue", "rgb(169, 200, 247)", "rgb(23, 23, 23)"],
    ["default", "dark", "blue", "rgb(169, 200, 247)", "rgb(23, 23, 23)"],
    ["default", "dark", "", "rgb(247, 207, 29)", "rgb(23, 23, 23)"],
    ["bevy", "light", "gin", "rgb(159, 207, 198)", "rgb(26, 26, 28)"],
    ["bevy", "dark", "gin", "rgb(159, 207, 198)", "rgb(26, 26, 28)"],
  ])("a block keeps its colours in the %s theme, %s, block '%s'", async (theme, scheme, block, fill, ink) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Full block={block} />
      </div>,
    );
    expect(getComputedStyle(header()).backgroundColor).toBe(fill);
    for (const part of ["h1", ".np-article-header-summary", ".np-article-header-details"]) {
      expect(getComputedStyle(find(part)).color).toBe(ink);
    }
  });

  test("a plain link takes the colour of its words, and shows hover and focus together", async () => {
    await render(
      <ArticleHeader
        block="blue"
        title="After the wave"
        summary={
          <>
            A story about <a href="#prussian">Prussian blue</a>.
          </>
        }
      />,
    );
    const link = page.getByRole("link");
    const style = getComputedStyle(link.element());
    expect(style).toMatchObject({
      color: "rgb(23, 23, 23)",
      textDecorationLine: "underline",
      textDecorationThickness: "1px",
    });
    await link.hover();
    await pressTab();
    await expect.element(link).toHaveFocus();
    expect(style).toMatchObject({
      textDecorationThickness: "2px",
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineColor: "rgb(23, 23, 23)",
    });
  });

  test("a site's own CSS wins", async () => {
    await render(
      <>
        <style>{".mine { background-color: rgb(1, 2, 3) } .mine h1 { font-size: 50px }"}</style>
        <ArticleHeader className="mine" block="blue" title="Slow Looms" />
      </>,
    );
    expect(getComputedStyle(header()).backgroundColor).toBe("rgb(1, 2, 3)");
    expect(fontSize(title())).toBe(50);
  });
});

test("the server's HTML starts in the browser without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(<Full block="blue" />);
  const before = title();
  const root = hydrateRoot(container, <Full block="blue" />, {
    onRecoverableError: (error) => console.error(error),
  });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(title()).toBe(before);
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
});
