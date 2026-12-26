import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import SeveralValues from "./examples/several-values.tsx";
import { ArtworkFacts, Fact } from "./index.ts";

const list = () => document.querySelector("dl") as HTMLElement;
const rows = () => [...document.querySelectorAll<HTMLElement>(".np-fact")];
const box = (element: Element) => element.getBoundingClientRect();
const names = () => rows().map((row) => row.querySelector("dt") as HTMLElement);
const values = () => rows().map((row) => row.querySelector("dd") as HTMLElement);

afterEach(() => {
  document.documentElement.style.fontSize = "";
});

const poster = (
  <>
    <Fact name="Date">1893</Fact>
    <Fact name="Collection">The Metropolitan Museum of Art</Fact>
    <Fact name="Number">32.88.17</Fact>
  </>
);

test("is a description list, with a name and a value in each group", () => {
  const html = renderToStaticMarkup(
    <ArtworkFacts>
      <Fact name="Date">1893</Fact>
    </ArtworkFacts>,
  );
  expect(html).toBe(
    '<dl class="np-artwork-facts np-layout"><div class="np-fact"><dt>Date</dt><dd>1893</dd></div></dl>',
  );
});

test.each<[string, ReactNode]>([
  ["null", null],
  ["undefined", undefined],
  ["false", false],
  ["true", true],
  ["an empty string", ""],
  ["only a space", " "],
  ["an empty array", []],
  ["an array with nothing in it", [null, "", [false, undefined]]],
])("a fact with %s draws nothing, and leaves no line or space", async (_, value) => {
  await render(
    <div style={{ display: "grid", gap: 24 }}>
      <ArtworkFacts>
        <Fact name="Size">{value}</Fact>
      </ArtworkFacts>
      <p style={{ margin: 0, height: 20 }}>After</p>
    </div>,
  );
  expect(rows()).toHaveLength(0);
  expect(box(list().parentElement as Element).height).toBe(20);
});

test.each<[string, ReactNode, string]>([
  ["zero", 0, "0"],
  ["zero in an array", [null, 0], "0"],
  ["words beside nothing", [null, "Paris"], "Paris"],
  ["an element", <i key="title">Apples</i>, "Apples"],
])("%s is a value", async (_, value, text) => {
  await render(
    <ArtworkFacts>
      <Fact name="Copies">{value}</Fact>
    </ArtworkFacts>,
  );
  expect(values()[0]).toHaveTextContent(text);
});

test("has a line above each row and one under the last, when facts are missing too", async () => {
  await render(
    <ArtworkFacts>
      <Fact name="Date">1893</Fact>
      <Fact name="Size">138 × 99 cm</Fact>
      <Fact name="Number">{null}</Fact>
    </ArtworkFacts>,
  );
  const lines = rows().map((row) => {
    const { borderTopWidth, borderBottomWidth } = getComputedStyle(row);
    return [borderTopWidth, borderBottomWidth];
  });
  expect(lines).toEqual([
    ["1px", "0px"],
    ["1px", "1px"],
  ]);
});

test("gives the value three times the room of the name, up to the width of an article", async () => {
  await render(
    <div style={{ width: 1000 }}>
      <ArtworkFacts>{poster}</ArtworkFacts>
    </div>,
  );
  expect(box(list()).width).toBe(640);
  const [name, value] = [box(names()[0]!), box(values()[0]!)];
  const gap = value.left - name.right;
  expect(gap).toBe(Number.parseFloat(getComputedStyle(list()).columnGap));
  expect(value.width / name.width).toBeCloseTo(3, 1);
});

test("stays in two columns on the smallest phone, in one line down the page, and never cuts a normal name", async () => {
  await render(<ArtworkFacts style={{ width: 288 }}>{poster}</ArtworkFacts>);
  expect(new Set(values().map((value) => box(value).left)).size).toBe(1);
  expect(box(values()[1]!).top).toBe(box(names()[1]!).top);
  const words = document.createRange();
  words.selectNodeContents(names()[1]!);
  expect(words.getClientRects()).toHaveLength(1);
  expect(list().scrollWidth).toBeLessThanOrEqual(288);
});

test("stacks when text is twice as large, or the space is very narrow", async () => {
  const { rerender } = await render(<ArtworkFacts style={{ width: 240 }}>{poster}</ArtworkFacts>);
  const isStacked = () => box(values()[0]!).top >= box(names()[0]!).bottom;
  expect(isStacked()).toBe(true);
  await rerender(<ArtworkFacts style={{ width: 390 }}>{poster}</ArtworkFacts>);
  expect(isStacked()).toBe(false);
  document.documentElement.style.fontSize = "200%";
  expect(isStacked()).toBe(true);
});

test.each([
  [288, "100%"],
  [240, "100%"],
  [288, "200%"],
  [640, "200%"],
])("very long words stay inside %ipx at %s text", async (width, fontSize) => {
  document.documentElement.style.fontSize = fontSize;
  await render(
    <ArtworkFacts style={{ width }}>
      <Fact name="Donaudampfschifffahrtsgesellschaftskapitän">Rindfleischetikettierungsüberwachungsaufgabe</Fact>
      <Fact name="Page">
        <a href="#page">https://example.com/archive/1893/aristide-bruant-dans-son-cabaret</a>
      </Fact>
    </ArtworkFacts>,
  );
  expect(list().scrollWidth).toBeLessThanOrEqual(width);
  for (const [index, name] of names().entries()) {
    expect(name.scrollWidth).toBeLessThanOrEqual(Math.ceil(box(name).width));
    const value = values()[index]!;
    expect(box(value).right).toBeLessThanOrEqual(box(list()).right + 0.5);
    expect(box(value).width).toBeGreaterThan(100);
  }
});

test("keeps a width beside something else, and in a box that fits its content", async () => {
  await render(
    <>
      <div style={{ display: "flex", width: 400 }}>
        <div style={{ flex: "none", width: 100 }} />
        <ArtworkFacts>{poster}</ArtworkFacts>
      </div>
      <div style={{ display: "grid", placeContent: "center", width: 400 }}>
        <ArtworkFacts>{poster}</ArtworkFacts>
      </div>
    </>,
  );
  const expected = Math.min(256, innerWidth / 2);
  for (const element of document.querySelectorAll("dl")) expect(box(element).width).toBeCloseTo(expected, 0);
});

test("never makes a grid around it wider than the screen, with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await render(
    <div style={{ display: "grid", width: 288 }}>
      <div>
        <ArtworkFacts>{poster}</ArtworkFacts>
      </div>
    </div>,
  );
  expect(box(list()).width).toBe(288);
});

test("rows stay together when the list is as tall as a picture beside it", async () => {
  await render(<ArtworkFacts style={{ height: 600 }}>{poster}</ArtworkFacts>);
  expect(box(rows()[0]!).height).toBeLessThan(60);
});

test("puts names on the right in a page that reads from right to left", async () => {
  await render(
    <div dir="rtl">
      <ArtworkFacts>{poster}</ArtworkFacts>
    </div>,
  );
  expect(box(names()[0]!).left).toBeGreaterThan(box(values()[0]!).right);
});

test("a link alone is underlined, and can be pressed across the height of its row", async () => {
  await render(
    <ArtworkFacts>
      <Fact name="Collection">
        <a href="#museum">The Metropolitan Museum of Art</a>
      </Fact>
      <Fact name="Artists">
        <ul>
          <li>
            <a href="#one">Hokusai</a>
          </li>
          <li>
            <a href="#two">Hiroshige</a>
          </li>
        </ul>
      </Fact>
    </ArtworkFacts>,
  );
  for (const link of page.getByRole("link").elements()) {
    expect(getComputedStyle(link).textDecorationLine).toBe("underline");
    expect(getComputedStyle(link).color).toBe(getComputedStyle(list()).color);
    const { left, top, height } = box(link);
    for (const distance of [-21, 0, 21]) {
      expect(document.elementFromPoint(left + 10, top + height / 2 + distance)).toBe(link);
    }
  }
});

test("Tab goes through the links, and focus is visible, also on a block", async () => {
  await render(
    <div data-np-block="blue">
      <ArtworkFacts>
        <Fact name="Artist">
          <a href="#artist">Hokusai</a>
        </Fact>
        <Fact name="Medium">
          Ink on <a href="#paper">paper</a>
        </Fact>
      </ArtworkFacts>
    </div>,
  );
  for (const name of ["Hokusai", "paper"]) {
    await pressTab();
    const link = page.getByRole("link", { name });
    await expect.element(link).toHaveFocus();
    expect(getComputedStyle(link.element())).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineColor: "rgb(23, 23, 23)",
    });
  }
});

test("leaves the library's own links as they are", async () => {
  await render(
    <ArtworkFacts>
      <Fact name="Book">
        <a className="np-button" href="#book">
          Book a visit
        </a>
      </Fact>
    </ArtworkFacts>,
  );
  expect(getComputedStyle(page.getByRole("link").element()).textDecorationLine).toBe("none");
});

test("several values and lines go under each other, without bullets or extra space", async () => {
  await render(<SeveralValues />);
  const [colours, size] = values() as [HTMLElement, HTMLElement];
  const items = page.getByRole("listitem").elements();
  expect(items.map((item) => box(item).left)).toEqual(items.map(() => box(colours).left));
  expect(box(items[0]!).top).toBe(box(names()[0]!).top);
  expect(getComputedStyle(colours.querySelector("ul") as Element).listStyleType).toBe("none");
  const lineHeight = Number.parseFloat(getComputedStyle(size).lineHeight);
  expect(box(size).height).toBeCloseTo(2 * lineHeight, 0);
  expect(box(colours).height).toBeCloseTo(3 * lineHeight, 0);
});

test("copied facts are readable, with each name before its value", async () => {
  await render(<ArtworkFacts>{poster}</ArtworkFacts>);
  const selection = getSelection() as Selection;
  selection.selectAllChildren(list());
  const lines = selection
    .toString()
    .split(/\s*[\n\t]\s*/)
    .filter(Boolean);
  selection.removeAllRanges();
  expect(lines).toEqual(["Date", "1893", "Collection", "The Metropolitan Museum of Art", "Number", "32.88.17"]);
});

test.each([
  ["default", "light", "rgb(91, 91, 88)", "rgb(23, 23, 23)"],
  ["default", "dark", "rgb(171, 170, 165)", "rgb(242, 241, 238)"],
  ["bevy", "light", "rgb(92, 93, 98)", "rgb(26, 26, 28)"],
])("names are soft and values are ink in the %s theme, %s", async (theme, scheme, soft, ink) => {
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme}>
      <ArtworkFacts>{poster}</ArtworkFacts>
    </div>,
  );
  expect(getComputedStyle(names()[0]!).color).toBe(soft);
  expect(getComputedStyle(values()[0]!).color).toBe(ink);
});

test("works in server HTML, and React keeps it", async () => {
  const report = vi.spyOn(console, "error").mockImplementation(() => {});
  const app = (
    <ArtworkFacts>
      {poster}
      <Fact name="Credit">{null}</Fact>
    </ArtworkFacts>
  );
  const container = document.createElement("div");
  container.innerHTML = renderToString(app);
  document.body.append(container);
  expect(rows()).toHaveLength(3);
  const fromServer = list();
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(list()).toBe(fromServer);
  expect(report).not.toHaveBeenCalled();
  report.mockRestore();
  root.unmount();
  container.remove();
});
