import type { ComponentProps, ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { ArticleText } from "../article-text/index.ts";
import { Button } from "../button/index.ts";
import { Notice } from "../notice/index.ts";
import { StoryGrid } from "../story-grid/index.ts";
import { Card } from "./index.ts";

const svg = (width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path fill="#a9c8f7" d="M0 0h999v999H0z"/></svg>`)}`;

const image = ({
  width = 300,
  height = 200,
  ...props
}: { width?: number; height?: number } & ComponentProps<"img">) => (
  <img src={svg(width, height)} width={width} height={height} alt="" {...props} />
);
const picture = image({});
const lost = image({ src: "data:," });
const link = <a href="#tide">High tide</a>;

const card = () => document.querySelector<HTMLElement>(".np-card")!;
const find = (name: string) => card().querySelector<HTMLElement>(`.np-card-${name}`)!;
const boxOf = (element: Element) => element.getBoundingClientRect();
const titleLink = () => page.getByRole("link", { name: "High tide" });
const colorOf = (element: Element) => getComputedStyle(element).backgroundColor;

const middleOf = (element: Element) => {
  element.scrollIntoView({ block: "center" });
  const { left, top, width, height } = boxOf(element);
  return document.elementFromPoint(left + width / 2, top + height / 2);
};

const inPlace = (width: number, children: ReactNode) => render(<div style={{ width }}>{children}</div>);

beforeEach(() => page.viewport(1280, 900));

describe("words", () => {
  test("the title is a heading of level 3, and another level keeps its size", async () => {
    const screen = await render(<Card title="High tide" />);
    expect(page.getByRole("heading", { name: "High tide", level: 3 }).element()).toHaveClass("np-heading-large");
    await screen.rerender(<Card title="High tide" level={2} />);
    expect(page.getByRole("heading", { name: "High tide", level: 2 }).element()).toHaveClass("np-heading-large");
  });

  test("a card with only a title leaves nothing empty", async () => {
    await render(<Card title="High tide" />);
    expect(card().querySelectorAll(":empty")).toHaveLength(0);
    expect(find("words").children).toHaveLength(1);
  });
});

describe("a title that is a link", () => {
  test.each([300, 640])("opens from the picture and the empty parts, with one tab stop, at %ipx", async (width) => {
    await inPlace(
      width,
      <>
        <Card title={link} picture={picture} />
        <Button>After</Button>
      </>,
    );
    expect(middleOf(find("picture"))).toBe(titleLink().element());
    const { right, bottom } = boxOf(card());
    expect(document.elementFromPoint(right - 5, bottom - 5)).toBe(titleLink().element());
    expect(page.getByRole("link").elements()).toHaveLength(1);
    await pressTab();
    await expect.element(titleLink()).toHaveFocus();
    await pressTab();
    await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
  });

  test("the words, links and buttons after it still work", async () => {
    const onBook = vi.fn();
    await inPlace(
      300,
      <Card title={link} details="Today" actions={<Button onClick={onBook}>Book</Button>}>
        <p>
          With <a href="#ines">Ines Calloway</a>
        </p>
      </Card>,
    );
    const author = page.getByRole("link", { name: "Ines Calloway" }).element();
    expect(middleOf(author)).toBe(author);
    expect(middleOf(find("details"))).toBe(find("details"));
    await page.getByRole("button", { name: "Book" }).click();
    expect(onBook).toHaveBeenCalledTimes(1);
  });

  test("a card without a link has no link and nothing over it", async () => {
    await inPlace(300, <Card title="High tide" picture={picture} />);
    expect(page.getByRole("link").elements()).toHaveLength(0);
    expect(middleOf(find("picture"))).toBe(card().querySelector("img"));
  });

  test("a heading in the text of a card keeps its own link", async () => {
    await inPlace(
      300,
      <Card title="Tides">
        <h4 className="np-heading">{link}</h4>
      </Card>,
    );
    const { right, bottom } = boxOf(card());
    expect(document.elementFromPoint(right - 5, bottom - 5)).not.toBe(titleLink().element());
  });

  test("the mouse on the picture underlines the title, and nothing moves", async () => {
    await inPlace(300, <Card title={link} picture={picture} />);
    const { top } = boxOf(card());
    expect(getComputedStyle(titleLink().element()).textDecorationLine).toBe("none");
    await userEvent.hover(find("picture"), { force: true });
    expect(getComputedStyle(titleLink().element()).textDecorationLine).toBe("underline");
    expect(boxOf(card()).top).toBe(top);
  });

  test("focus shows a 3px outline", async () => {
    await inPlace(300, <Card title={link} picture={picture} />);
    await pressTab();
    expect(getComputedStyle(titleLink().element())).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
  });
});

describe("picture", () => {
  test("reaches three edges in a narrow card, in its own shape", async () => {
    await inPlace(300, <Card title="High tide" picture={picture} />);
    const { left, top, width, height } = boxOf(card().querySelector("img")!);
    expect([left, top]).toEqual([boxOf(card()).left, boxOf(card()).top]);
    expect(width).toBe(300);
    expect(height).toBeCloseTo(200, 0);
    expect(boxOf(find("words")).top).toBeCloseTo(boxOf(find("picture")).bottom, 0);
  });

  test.each(["ltr", "rtl"])("stands beside the words in a wide card, %s", async (dir) => {
    await inPlace(
      600,
      <div dir={dir}>
        <Card title="High tide" picture={image({ width: 200, height: 400 })} />
      </div>,
    );
    const shown = boxOf(card().querySelector("img")!);
    expect(shown.width).toBeCloseTo(240, 0);
    expect(shown.height).toBeCloseTo(480, 0);
    expect(boxOf(card()).height).toBeCloseTo(480, 0);
    if (dir === "ltr") expect(shown.right).toBeCloseTo(boxOf(find("words")).left, 0);
    else expect(shown.left).toBeCloseTo(boxOf(find("words")).right, 0);
  });

  test("fills the height when a wide card has more words than picture", async () => {
    await inPlace(
      600,
      <Card title="High tide" picture={image({ width: 400, height: 100 })}>
        {"Cut into wood by hand. ".repeat(20)}
      </Card>,
    );
    expect(boxOf(card()).height).toBeGreaterThan(300);
    expect(boxOf(card().querySelector("img")!).height).toBeCloseTo(boxOf(card()).height, 0);
  });

  test.each([300, 600])("closes its place when it does not load, at %ipx", async (width) => {
    await inPlace(width, <Card title="High tide" picture={lost} />);
    await expect.poll(() => getComputedStyle(find("picture")).display).toBe("none");
    expect(boxOf(find("words")).width).toBe(width);
    expect(boxOf(find("words")).top).toBe(boxOf(card()).top);
  });
});

describe("colour", () => {
  const quiet = () => page.getByRole("button", { name: "Book" }).element();
  const content = (
    <>
      <Notice data-testid="notice">Sold out.</Notice>
      <Button>Book</Button>
    </>
  );

  test.each([
    ["default", "light", "rgb(236, 235, 231)"],
    ["default", "dark", "rgb(34, 34, 33)"],
    ["bevy", "light", "rgb(228, 229, 231)"],
  ])("is wall grey, and buttons and notices show on it: %s theme, %s", async (theme, scheme, wall) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Card title="High tide">{content}</Card>
      </div>,
    );
    expect(colorOf(card())).toBe(wall);
    expect(colorOf(quiet())).not.toBe(wall);
    expect(colorOf(page.getByTestId("notice").element())).not.toBe(wall);
  });

  test.each(["default", "bevy"])("is white on a block, and buttons and notices show on it: %s theme", async (theme) => {
    await render(
      <div data-np-theme={theme} data-np-scheme="dark">
        <div data-np-block="">
          <Card title="High tide">{content}</Card>
        </div>
      </div>,
    );
    expect(colorOf(card())).toBe("rgb(255, 255, 255)");
    expect(colorOf(quiet())).not.toBe("rgb(255, 255, 255)");
    expect(colorOf(page.getByTestId("notice").element())).not.toBe("rgb(255, 255, 255)");
  });

  test("can have a block colour, with a white quiet button, also inside another block", async () => {
    await render(
      <div data-np-block="pink">
        <Card title="High tide" block="blue">
          {content}
        </Card>
      </div>,
    );
    expect(colorOf(card())).toBe("rgb(169, 200, 247)");
    expect(colorOf(quiet())).toBe("rgb(255, 255, 255)");
  });
});

describe("together", () => {
  const cards = (count: number) =>
    Array.from({ length: count }, (_, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: the cards never change
      <Card key={index} title="Friend" actions={<Button>Join</Button>}>
        {"Every show for free. ".repeat(index * 3 + 1)}
      </Card>
    ));

  test("in a StoryGrid list, cards are equally high, their buttons line up, and there is no line above", async () => {
    await inPlace(1000, <StoryGrid layout="list">{cards(3)}</StoryGrid>);
    const heights = [...document.querySelectorAll(".np-card")].map((element) => Math.round(boxOf(element).height));
    const buttons = page
      .getByRole("button")
      .elements()
      .map((element) => Math.round(boxOf(element).top));
    expect(new Set(heights).size).toBe(1);
    expect(new Set(buttons).size).toBe(1);
    for (const item of page.getByRole("listitem").elements()) {
      expect(getComputedStyle(item)).toMatchObject({ borderTopWidth: "0px", paddingTop: "0px" });
    }
  });

  test("in an ArticleText it is as wide as the text, and keeps its own type", async () => {
    await inPlace(
      1200,
      <ArticleText>
        <p>Before</p>
        <Card title="High tide" details={<a href="#ines">Ines</a>}>
          <p>Words</p>
        </Card>
        <p>After</p>
      </ArticleText>,
    );
    expect(boxOf(card()).width).toBeCloseTo(boxOf(page.getByText("Before").element()).width, 0);
    expect(getComputedStyle(page.getByText("Words").element()).marginBottom).toBe("0px");
    const underline = getComputedStyle(page.getByRole("link", { name: "Ines" }).element());
    expect(underline.textDecorationLine).toBe("underline");
  });
});

test("long words wrap in 288px, also with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  const word = "Donaudampfschifffahrtsgesellschaft";
  await inPlace(
    288,
    <Card title={<a href="#long">{word}</a>} details={word} picture={picture} actions={<Button>{word}</Button>}>
      {word}
    </Card>,
  );
  expect(card().scrollWidth).toBeLessThanOrEqual(288);
  expect(find("words").scrollWidth).toBeLessThanOrEqual(find("words").clientWidth);
  document.documentElement.style.fontSize = "";
});

test("it keeps a width in a flex row", async () => {
  await inPlace(
    900,
    <div style={{ display: "flex" }}>
      <Card title="High tide" />
    </div>,
  );
  expect(boxOf(card()).width).toBeGreaterThanOrEqual(200);
});

test("the server's HTML is complete, and starts in the browser without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <Card title={link} details="Today" picture={picture} actions={<Button>Book</Button>}>
      Cut into wood.
    </Card>
  );
  container.innerHTML = renderToString(app);
  expect(middleOf(find("picture"))).toBe(titleLink().element());
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});
