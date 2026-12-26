import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { TextLink } from "../text-link/index.ts";
import LongPath from "./examples/long-path.tsx";
import { Breadcrumbs } from "./index.ts";

const link = (name: string) => page.getByRole("link", { name });
const styleOf = (name: string) => getComputedStyle(link(name).element());

function textRects(element: Element) {
  const words = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const rects: DOMRect[] = [];
  while (words.nextNode()) {
    const range = document.createRange();
    range.selectNodeContents(words.currentNode);
    rects.push(...range.getClientRects());
  }
  return rects.filter(({ width }) => width > 0);
}

const elementAt = (x: number, y: number) => document.elementFromPoint(x, y);

test("is a named list of links that ends with this page", async () => {
  await render(
    <Breadcrumbs current="Apples">
      <a href="#works">Works</a>
      <a href="#paintings">Paintings</a>
    </Breadcrumbs>,
  );
  const path = page.getByRole("navigation", { name: "Breadcrumbs" });
  await expect.element(path.getByRole("list")).toBeVisible();
  const items = path.getByRole("listitem").elements();
  expect(items.map((item) => item.textContent)).toEqual(["Works", "Paintings", "Apples"]);
  expect(items.map((item) => item.getAttribute("aria-current"))).toEqual([null, null, "page"]);
  expect(path.getByRole("link").elements()).toHaveLength(2);
});

test("without current, there are only links and none is this page", async () => {
  await render(
    <Breadcrumbs>
      <a href="#stories">Stories</a>
      <a href="#printmaking">Printmaking</a>
    </Breadcrumbs>,
  );
  expect(page.getByRole("listitem").elements()).toHaveLength(2);
  expect(document.querySelector("[aria-current]")).toBeNull();
  expect(getComputedStyle(page.getByRole("listitem").last().element(), "::after").content).toBe("none");
});

test("leaves out empty places, and shows nothing when there is nothing", async () => {
  const { container, rerender } = await render(
    <Breadcrumbs current="Apples">
      {null}
      <a href="#works">Works</a>
      {false}
      {undefined}
    </Breadcrumbs>,
  );
  expect(page.getByRole("listitem").elements()).toHaveLength(2);
  await rerender(<Breadcrumbs>{null}</Breadcrumbs>);
  expect(container.innerHTML).toBe("");
  await rerender(<Breadcrumbs current="Apples" />);
  expect(page.getByRole("listitem").elements()).toHaveLength(1);
});

test("its name can be replaced", async () => {
  const { rerender } = await render(<Breadcrumbs label="Fil d’Ariane" current="Pommes" />);
  await expect.element(page.getByRole("navigation")).toHaveAccessibleName("Fil d’Ariane");
  await rerender(<Breadcrumbs aria-label="You are here" current="Apples" />);
  await expect.element(page.getByRole("navigation")).toHaveAccessibleName("You are here");
});

test("the slash has empty words for a screen reader", async () => {
  await render(<LongPath />);
  const { content } = getComputedStyle(page.getByRole("listitem").first().element(), "::after");
  expect(content).toBe('"/ " / ""');
});

test("Tab goes through the links in order, focus is visible, and Enter follows one", async () => {
  await render(
    <Breadcrumbs current="Apples">
      <a href="#works">Works</a>
      <a href="#paintings">Paintings</a>
    </Breadcrumbs>,
  );
  await pressTab();
  await expect.element(link("Works")).toHaveFocus();
  expect(styleOf("Works")).toMatchObject({
    outlineStyle: "solid",
    outlineWidth: "3px",
    outlineColor: "rgb(27, 79, 216)",
  });
  await pressTab();
  await expect.element(link("Paintings")).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(location.hash).toBe("#paintings");
});

test("links are always underlined, this page is not, and hover makes the line thicker", async () => {
  await render(
    <Breadcrumbs current="Apples">
      <a href="#works">Works</a>
    </Breadcrumbs>,
  );
  expect(styleOf("Works")).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "1px" });
  expect(getComputedStyle(page.getByText("Apples").element()).textDecorationLine).toBe("none");
  await link("Works").hover();
  expect(styleOf("Works").textDecorationThickness).toBe("2px");
});

test("links are ink and this page is soft, also when a site's links take the colour around them", async () => {
  const { rerender } = await render(
    <Breadcrumbs current="Apples">
      <a href="#works">Works</a>
    </Breadcrumbs>,
  );
  const colours = () => [styleOf("Works").color, getComputedStyle(page.getByText("Apples").element()).color];
  const before = colours();
  expect(before).toEqual(["rgb(23, 23, 23)", "rgb(91, 91, 88)"]);
  await rerender(
    <>
      <style>{"a { color: inherit }"}</style>
      <Breadcrumbs current="Apples">
        <a href="#works">Works</a>
      </Breadcrumbs>
    </>,
  );
  expect(colours()).toEqual(before);
});

test("a link keeps its hover line while it has focus", async () => {
  await render(
    <Breadcrumbs>
      <a href="#works">Works</a>
    </Breadcrumbs>,
  );
  await pressTab();
  await link("Works").hover();
  expect(styleOf("Works")).toMatchObject({ outlineStyle: "solid", textDecorationThickness: "2px" });
});

test("on a block, everything takes the block's text colour", async () => {
  document.documentElement.dataset.npScheme = "dark";
  await render(
    <div data-np-block="blue">
      <Breadcrumbs current="Apples">
        <a href="#works">Works</a>
      </Breadcrumbs>
    </div>,
  );
  expect(styleOf("Works").color).toBe("rgb(23, 23, 23)");
  expect(getComputedStyle(page.getByText("Apples").element()).color).toBe("rgb(23, 23, 23)");
  await pressTab();
  expect(styleOf("Works").outlineColor).toBe("rgb(23, 23, 23)");
});

test("a short word is 44px high and wide to touch", async () => {
  await render(
    <div style={{ padding: 40 }}>
      <Breadcrumbs current="Apples">
        <a href="#art">Art</a>
        <a href="#prints">Prints</a>
      </Breadcrumbs>
    </div>,
  );
  const art = link("Art").element();
  const { left, right, top, bottom, width, height } = art.getBoundingClientRect();
  expect(width).toBeGreaterThanOrEqual(44);
  expect(height).toBeGreaterThanOrEqual(44);
  for (const x of [left + 1, right - 2]) {
    for (const y of [top + 1, bottom - 1]) expect(elementAt(x, y)).toBe(art);
  }
});

test("one row is 44px high, and each further row adds 36px", async () => {
  const { rerender } = await render(<Breadcrumbs current="Apples" />);
  const height = () => page.getByRole("navigation").element().getBoundingClientRect().height;
  expect(height()).toBe(44);
  await rerender(<Breadcrumbs style={{ width: 200 }} current="Under the Wave off Kanagawa" />);
  expect(height()).toBe(80);
});

test("rows close together do not take each other's clicks", async () => {
  await render(
    <div style={{ padding: 40, width: 260 }}>
      <LongPath />
    </div>,
  );
  for (const each of page.getByRole("link").elements()) {
    for (const { left, right, top, bottom } of textRects(each)) {
      expect(elementAt((left + right) / 2, top + 1)).toBe(each);
      expect(elementAt((left + right) / 2, bottom - 1)).toBe(each);
    }
  }
  const last = page.getByText("Under the Wave off Kanagawa").element();
  for (const { left, right, top } of textRects(last)) expect(elementAt((left + right) / 2, top + 1)).toBe(last);
});

test("a slash never starts a line, and nothing sticks out, at any width", async () => {
  await render(
    <div data-testid="space">
      <Breadcrumbs current="1893">
        <a href="#art">Art</a>
        <a href="#century">19th century</a>
        <a href="#1857">1857</a>
        <a href="#views">Thirty-six Views of Mount Fuji</a>
        <a href="#japan">日本</a>
        <TextLink href="#blue">Prussian blue</TextLink>
      </Breadcrumbs>
    </div>,
  );
  const space = page.getByTestId("space").element() as HTMLElement;
  const items = page.getByRole("listitem").elements();
  for (let width = 160; width <= 640; width += 7) {
    space.style.width = `${width}px`;
    expect(space.scrollWidth).toBeLessThanOrEqual(width);
    for (const item of items.slice(0, -1)) {
      const lastWord = textRects(item).at(-1)!;
      const withSlash = [...item.getClientRects()].at(-1)!;
      expect(Math.abs(withSlash.bottom - lastWord.bottom), `${item.textContent} at ${width}px`).toBeLessThan(12);
      expect(withSlash.right).toBeGreaterThan(lastWord.right + 8);
    }
  }
});

test("long words wrap, also with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  onTestFinished(() => {
    document.documentElement.style.fontSize = "";
  });
  await render(
    <div data-testid="space" style={{ width: 288 }}>
      <Breadcrumbs current="Donaudampfschifffahrtsgesellschaft">
        <a href="#long">Rindfleischetikettierungsüberwachung</a>
        <a href="#century">Printing in the nineteenth century</a>
      </Breadcrumbs>
    </div>,
  );
  expect(page.getByTestId("space").element().scrollWidth).toBeLessThanOrEqual(288);
});

test("runs from right to left, also when two names beside each other are in English", async () => {
  await render(
    <div dir="rtl">
      <Breadcrumbs current="كاناغاوا">
        <a href="#works">أعمال</a>
        <a href="#prints">Prints</a>
        <a href="#japan">Japan</a>
        <a href="#hokusai" lang="en" dir="ltr">
          Hokusai
        </a>
      </Breadcrumbs>
    </div>,
  );
  const items = page.getByRole("listitem").elements();
  const words = items.map((item) => textRects(item)[0]!);
  for (const [index, word] of words.slice(1).entries()) {
    expect(words[index]!.left - word.right).toBeGreaterThan(16);
    expect(words[index]!.left - word.right).toBeLessThan(28);
  }
});

test("focus moves nothing, wherever the lines break", async () => {
  await render(
    <div data-testid="space">
      <LongPath />
    </div>,
  );
  const space = page.getByTestId("space").element() as HTMLElement;
  const links = page.getByRole("link").elements() as HTMLElement[];
  const places = () =>
    page
      .getByRole("listitem")
      .elements()
      .flatMap(textRects)
      .map(({ left, top }) => `${Math.round(left)} ${Math.round(top)}`)
      .join();
  await pressTab();
  const moved: number[] = [];
  for (let width = 150; width <= 420; width += 2) {
    space.style.width = `${width}px`;
    (document.activeElement as HTMLElement).blur();
    const before = places();
    for (const each of links) {
      each.focus();
      expect(getComputedStyle(each).outlineStyle).toBe("solid");
      if (places() !== before) moved.push(width);
    }
  }
  expect(moved).toEqual([]);
});

test("the focus outline does not cross the words of a link on several lines", async () => {
  await render(
    <div style={{ width: 170 }}>
      <LongPath />
    </div>,
  );
  const long = link("Thirty-six Views of Mount Fuji").element() as HTMLElement;
  await pressTab();
  long.focus();
  const { outlineStyle, outlineOffset } = getComputedStyle(long);
  expect(outlineStyle).toBe("solid");
  const offset = Number.parseFloat(outlineOffset);
  const words = textRects(long);
  const lines = [...long.getClientRects()];
  expect(lines.length).toBeGreaterThan(1);
  for (const [index, line] of lines.entries()) {
    expect(line.left - offset).toBeLessThanOrEqual(words[index]!.left + 0.5);
    expect(line.right + offset).toBeGreaterThanOrEqual(words[index]!.right - 0.5);
  }
});

test("a text link inside looks like any other link here", async () => {
  await render(
    <Breadcrumbs>
      <a href="#works">Works</a>
      <TextLink href="#prints">Prints</TextLink>
    </Breadcrumbs>,
  );
  const [plain, textLink] = [styleOf("Works"), styleOf("Prints")];
  expect(textLink.color).toBe(plain.color);
  expect(textLink.textDecorationThickness).toBe(plain.textDecorationThickness);
  expect(textLink.fontSize).toBe(plain.fontSize);
});

test("the server's HTML has the whole path, and React keeps it", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(<LongPath />);
  expect(container.querySelectorAll("li")).toHaveLength(6);
  const nav = container.querySelector("nav");
  const root = hydrateRoot(container, <LongPath />, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(container.querySelector("nav")).toBe(nav);
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});
