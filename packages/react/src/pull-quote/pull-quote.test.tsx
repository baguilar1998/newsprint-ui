import { createRef } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { PullQuote } from "./index.ts";

const words = "The blue is what made the distance possible.";
const longWords =
  "For a year and a half she drew the horses of Paris twice a week, so that nobody could say she had guessed.";

const figure = () => page.getByRole("figure").element();
const quote = () => figure().querySelector(".np-pull-quote-words")!;
const caption = () => figure().querySelector(".np-pull-quote-source")!;
const styleOf = (element: Element) => getComputedStyle(element);
const sizeOf = (element: Element) => Number.parseFloat(styleOf(element).fontSize);

afterEach(async () => {
  document.documentElement.style.fontSize = "";
  await page.viewport(414, 896);
});

describe("what a screen reader gets", () => {
  test("a quotation, with its source as the name of the figure", async () => {
    await render(<PullQuote source="Ruth Abara, in Letters">{words}</PullQuote>);
    await expect.element(page.getByRole("blockquote")).toHaveTextContent(words);
    expect(quote()).not.toHaveTextContent("Ruth Abara");
    await expect.element(page.getByRole("figure", { name: "Ruth Abara, in Letters" })).toBeVisible();
  });

  test("it is read out, unless aria-hidden says that it repeats the article", async () => {
    const { rerender } = await render(<PullQuote>{words}</PullQuote>);
    await expect.element(page.getByRole("blockquote")).toBeVisible();

    await rerender(<PullQuote aria-hidden="true">{words}</PullQuote>);
    expect(page.getByRole("blockquote").query()).toBeNull();
    await expect.element(page.getByText(words)).toBeVisible();
  });
});

describe("missing content", () => {
  test("without a source there is no caption", async () => {
    await render(<PullQuote source="">{words}</PullQuote>);
    expect(figure().querySelector("figcaption")).toBeNull();
  });

  test("without words there is no empty block", async () => {
    const { container } = await render(<PullQuote source="Ruth Abara">{""}</PullQuote>);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("colour", () => {
  test.each([
    ["default", undefined, "rgb(247, 207, 29)"],
    ["default", "blue", "rgb(169, 200, 247)"],
    ["bevy", undefined, "rgb(228, 229, 231)"],
    ["bevy", "gin", "rgb(159, 207, 198)"],
  ])("%s theme, block %s, is the same in light and dark", async (theme, block, colour) => {
    for (const scheme of ["light", "dark"]) {
      const { unmount } = await render(
        <div data-np-theme={theme} data-np-scheme={scheme}>
          <PullQuote block={block} source="Ruth Abara">
            {words}
          </PullQuote>
        </div>,
      );
      const ink = theme === "bevy" ? "rgb(26, 26, 28)" : "rgb(23, 23, 23)";
      expect(styleOf(figure()).backgroundColor).toBe(colour);
      expect(styleOf(quote()).color).toBe(ink);
      expect(styleOf(caption()).color).toBe(ink);
      await unmount();
    }
  });
});

describe("size", () => {
  test("on a desktop it uses the display size, in columns 1 to 11, with 64px above and below", async () => {
    await page.viewport(1440, 900);
    await render(<PullQuote>{words}</PullQuote>);
    expect(sizeOf(quote())).toBeCloseTo(86.4, 0);
    expect(styleOf(quote()).fontWeight).toBe("800");

    const block = figure().getBoundingClientRect();
    const text = quote().getBoundingClientRect();
    const column = (block.width - 2 * 32 - 11 * 24) / 12;
    expect(text.left - block.left).toBeCloseTo(32, 0);
    expect(text.width).toBeCloseTo(11 * column + 10 * 24, 0);
    expect(text.top - block.top).toBeCloseTo(64, 0);
    expect(block.bottom - text.bottom).toBeCloseTo(64, 0);
  });

  test("on a phone it is 42px, at full width, with 48px above and below", async () => {
    await page.viewport(390, 844);
    await render(
      <div style={{ marginInline: -8 }}>
        <PullQuote>{words}</PullQuote>
      </div>,
    );
    const block = figure().getBoundingClientRect();
    const text = quote().getBoundingClientRect();
    expect(sizeOf(quote())).toBe(42);
    expect(text.width).toBeCloseTo(block.width - 2 * 16, 0);
    expect(text.top - block.top).toBeCloseTo(48, 0);
  });

  test("in a narrow column on a wide screen it is as small as on a phone", async () => {
    await page.viewport(1440, 900);
    await render(
      <div style={{ width: 360 }}>
        <PullQuote>{words}</PullQuote>
      </div>,
    );
    expect(sizeOf(quote())).toBe(42);
    expect(styleOf(figure().firstElementChild!).paddingTop).toBe("48px");
  });

  test.each([1440, 390])("more than 70 characters are smaller, in a window of %ipx", async (width) => {
    await page.viewport(width, 900);
    const { rerender } = await render(<PullQuote>{"a".repeat(70)}</PullQuote>);
    const display = sizeOf(quote());
    await rerender(<PullQuote>{"a".repeat(71)}</PullQuote>);
    expect(sizeOf(quote())).toBeLessThan(display);
    expect(sizeOf(quote())).toBeCloseTo(width === 1440 ? 63.36 : 32, 0);
  });

  test("words with an element inside keep the display size, and can ask for the smaller one", async () => {
    const mixed = (
      <>
        <i>Slow Looms</i>. {longWords}
      </>
    );
    const { rerender } = await render(<PullQuote>{mixed}</PullQuote>);
    expect(sizeOf(quote())).toBe(42);
    await rerender(<PullQuote className="np-pull-quote-long">{mixed}</PullQuote>);
    expect(sizeOf(quote())).toBe(32);
  });
});

describe("space", () => {
  test("it has no margins, also around a paragraph that MDX adds", async () => {
    await render(
      <PullQuote source="Ruth Abara">
        <p>{words}</p>
      </PullQuote>,
    );
    expect(styleOf(figure()).margin).toBe("0px");
    expect(styleOf(page.getByRole("blockquote").element()).margin).toBe("0px");
    expect(styleOf(page.getByRole("paragraph").element()).margin).toBe("0px");
  });

  test.each(["100%", "200%"])("long words wrap in 288px, with text at %s", async (fontSize) => {
    document.documentElement.style.fontSize = fontSize;
    await render(
      <div style={{ width: 288 }}>
        <PullQuote source="Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz">
          Donaudampfschifffahrtsgesellschaft
        </PullQuote>
      </div>,
    );
    expect(figure().getBoundingClientRect().width).toBe(288);
    expect(sizeOf(quote())).toBe(fontSize === "200%" ? 84 : 42);
    for (const part of [quote(), caption()]) {
      expect(part.scrollWidth).toBeLessThanOrEqual(part.clientWidth);
    }
  });

  test("in a language read from right to left, the empty column is on the left", async () => {
    await page.viewport(1440, 900);
    await render(
      <PullQuote dir="rtl" lang="ar">
        الأزرق هو ما جعل المسافة ممكنة.
      </PullQuote>,
    );
    const block = figure().getBoundingClientRect();
    const text = quote().getBoundingClientRect();
    expect(block.right - text.right).toBeCloseTo(32, 0);
    expect(text.left - block.left).toBeGreaterThan(100);
  });
});

describe("a link in the source", () => {
  const linkInSource = (
    <PullQuote block="blue" source={<a href="#letters">Letters</a>}>
      {words}
    </PullQuote>
  );
  const link = () => styleOf(page.getByRole("link").element());

  test("has the block's ink, and a thicker line on hover", async () => {
    await render(linkInSource);
    expect(link()).toMatchObject({
      color: "rgb(23, 23, 23)",
      textDecorationLine: "underline",
      textDecorationThickness: "1px",
    });
    await page.getByRole("link").hover();
    expect(link()).toMatchObject({ color: "rgb(23, 23, 23)", textDecorationThickness: "2px" });
  });

  test("shows a dark outline on focus, also in the dark theme", async () => {
    await render(<div data-np-scheme="dark">{linkInSource}</div>);
    await pressTab();
    await expect.element(page.getByRole("link")).toHaveFocus();
    expect(link()).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineColor: "rgb(23, 23, 23)",
    });
  });

  test("your own link with one of our classes keeps its look", async () => {
    await render(
      <PullQuote
        source={
          <a className="np-button np-button-main" href="#letters">
            Read the letters
          </a>
        }
      >
        {words}
      </PullQuote>,
    );
    expect(link()).toMatchObject({ color: "rgb(255, 255, 255)", textDecorationLine: "none" });
  });
});

test("passes on ref, class, style and other attributes", async () => {
  const ref = createRef<HTMLElement>();
  await render(
    <PullQuote ref={ref} className="mine" style={{ marginTop: 7 }} id="blue">
      {words}
    </PullQuote>,
  );
  expect(ref.current).toBe(figure());
  expect(figure()).toHaveClass("np-pull-quote", "mine");
  expect(figure()).toHaveAttribute("id", "blue");
  expect(styleOf(figure()).marginTop).toBe("7px");
});

test("the server's HTML has every word, and starts in the browser without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <PullQuote block="blue" source="Ruth Abara">
      {longWords}
    </PullQuote>
  );
  container.innerHTML = renderToString(app);
  expect(container).toHaveTextContent(`${longWords}Ruth Abara`);
  const fromServer = figure();
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(figure()).toBe(fromServer);
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});
