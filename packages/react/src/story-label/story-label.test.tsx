import type { ReactElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Text } from "../text/index.ts";
import { linkClass, TextLink } from "../text-link/index.ts";
import { StoryLabel } from "./index.ts";

const label = () => page.getByTestId("label").element();
const square = () => label().querySelector(".np-story-label-square");
const drawnSquare = () => getComputedStyle(square()!, "::before");
const link = () => page.getByRole("link");
const linkStyle = () => getComputedStyle(link().element());

test("prints the name, with a square of its colour that is not read out", async () => {
  await render(
    <Text size="base" data-testid="line">
      <StoryLabel block="blue" data-testid="label">
        Printmaking
      </StoryLabel>
      , by Ines Calloway
    </Text>,
  );
  expect(page.getByTestId("line").element().textContent).toBe("Printmaking, by Ines Calloway");
  expect(square()).toHaveAttribute("aria-hidden", "true");
  expect(drawnSquare().backgroundColor).toBe("rgb(169, 200, 247)");
  expect(Number.parseFloat(drawnSquare().width)).toBeCloseTo(17 * 0.75, 1);
  expect(drawnSquare().height).toBe(drawnSquare().width);
  expect(square()!.getBoundingClientRect().width).toBeCloseTo(17 * 1.15, 1);
  expect(getComputedStyle(square()!).backgroundColor).toBe("rgba(0, 0, 0, 0)");
});

test("without a colour there is only the word", async () => {
  await render(<StoryLabel data-testid="label">Letters</StoryLabel>);
  expect(label().innerHTML).toBe("Letters");
});

test("without a name there is nothing, not a lone square", async () => {
  const { container } = await render(
    <>
      <StoryLabel block="blue" />
      <StoryLabel block="blue">{""}</StoryLabel>
    </>,
  );
  expect(container.innerHTML).toBe("");
});

test("takes its size, font and colour from the words around it", async () => {
  await render(
    <Text size="small" tone="soft" data-testid="line">
      <StoryLabel block="blue" data-testid="label">
        <a href="#printmaking">Printmaking</a>
      </StoryLabel>
      , by Ines Calloway
    </Text>,
  );
  const { color, fontSize, fontFamily, fontWeight } = getComputedStyle(page.getByTestId("line").element());
  expect(getComputedStyle(label())).toMatchObject({ color, fontSize, fontFamily, fontWeight });
  expect(linkStyle()).toMatchObject({ color, fontSize, fontFamily, fontWeight });
});

test("the square makes no line higher", async () => {
  await render(
    <div>
      {["blue", undefined].map((block) => (
        <Text key={String(block)} size="base" data-testid={block ?? "none"}>
          <StoryLabel block={block}>Printmaking</StoryLabel>, by Ines Calloway
        </Text>
      ))}
    </div>,
  );
  const height = (id: string) => page.getByTestId(id).element().getBoundingClientRect().height;
  expect(height("blue")).toBeCloseTo(height("none"), 1);
});

const names: [string, ReactElement | string][] = [
  ["a word", "Printmaking"],
  [
    "a link",
    <a key="link" href="#printmaking">
      Printmaking
    </a>,
  ],
  [
    "a link alone",
    <TextLink key="alone" variant="standalone" href="#printmaking">
      Printmaking
    </TextLink>,
  ],
];

test.each(names)("no line ends between the square and %s", async (_, name) => {
  await render(
    <Text size="base" data-testid="line">
      By Ines{" "}
      <StoryLabel block="blue" data-testid="label">
        {name}
      </StoryLabel>
    </Text>,
  );
  const line = page.getByTestId("line").element() as HTMLElement;
  const word = document.createRange();
  word.selectNodeContents(label().lastChild!);
  let wrapped = 0;
  for (let width = 260; width >= 120; width -= 2) {
    line.style.width = `${width}px`;
    const start = square()!.getBoundingClientRect();
    const middle = (start.top + start.bottom) / 2;
    const { top, bottom, left } = word.getClientRects()[0]!;
    expect(middle, `${width}px wide`).toBeGreaterThan(top);
    expect(middle, `${width}px wide`).toBeLessThan(bottom);
    expect(left, `${width}px wide`).toBeGreaterThan(start.left);
    if (start.left < line.getBoundingClientRect().left + 5) wrapped += 1;
  }
  expect(wrapped).toBeGreaterThan(0);
});

test("a link is underlined, and only the word is part of it", async () => {
  await render(
    <Text size="base">
      <StoryLabel block="blue" data-testid="label">
        <a href="#printmaking">Printmaking</a>
      </StoryLabel>
    </Text>,
  );
  expect(link().element().contains(square())).toBe(false);
  expect(link().element().getBoundingClientRect().left).toBeGreaterThan(label().getBoundingClientRect().left + 15);
  expect(linkStyle()).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "1px" });
  await link().hover();
  expect(linkStyle().textDecorationThickness).toBe("2px");
  expect(getComputedStyle(label()).textDecorationLine).toBe("none");
});

test("Tab reaches the link, focus is visible, and Enter follows it", async () => {
  await render(
    <StoryLabel block="blue">
      <a href="#printmaking">Printmaking</a>
    </StoryLabel>,
  );
  await pressTab();
  await expect.element(link()).toHaveFocus();
  await expect.element(link()).toHaveAccessibleName("Printmaking");
  expect(linkStyle()).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineColor: "rgb(27, 79, 216)" });
  await userEvent.keyboard("{Enter}");
  expect(location.hash).toBe("#printmaking");
  history.replaceState(null, "", location.pathname + location.search);
});

test("a link alone is at least 44px high and wide, also a router's own", async () => {
  await render(
    <StoryLabel block="teal">
      <a className={linkClass({ variant: "standalone" })} href="#gin">
        Gin
      </a>
    </StoryLabel>,
  );
  const { width, height } = link().element().getBoundingClientRect();
  expect(width).toBeGreaterThanOrEqual(44);
  expect(height).toBeGreaterThanOrEqual(44);
});

test("the focus outline of a link alone does not touch the square", async () => {
  await render(
    <Text size="base">
      <StoryLabel block="teal" data-testid="label">
        <TextLink variant="standalone" href="#gin">
          Gin
        </TextLink>
      </StoryLabel>
    </Text>,
  );
  await pressTab();
  const { outlineStyle, outlineWidth, outlineOffset } = linkStyle();
  expect(outlineStyle).toBe("solid");
  const outline = Number.parseFloat(outlineWidth) + Number.parseFloat(outlineOffset);
  const squareEnd = square()!.getBoundingClientRect().left + Number.parseFloat(drawnSquare().width);
  expect(link().element().getBoundingClientRect().left - outline - squareEnd).toBeGreaterThanOrEqual(3);
});

test("long names wrap with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await render(
    <div data-testid="narrow" style={{ width: 288 }}>
      <Text size="base">
        <StoryLabel block="green">Buchdruckerkunstgeschichtswissenschaften</StoryLabel>
      </Text>
      <StoryLabel block="orange">
        <TextLink variant="standalone" href="#painting">
          Painting, Buchdruckerkunstgeschichte and drawing
        </TextLink>
      </StoryLabel>
    </div>,
  );
  const narrow = page.getByTestId("narrow").element();
  expect(narrow.scrollWidth).toBeLessThanOrEqual(288);
  expect(link().element().getBoundingClientRect().right).toBeLessThanOrEqual(
    narrow.getBoundingClientRect().right + 0.5,
  );
  document.documentElement.style.fontSize = "";
});

test("on a block of colour there is no square, and focus takes the block's colour", async () => {
  await render(
    <div data-np-scheme="dark">
      <div data-np-block="blue">
        <StoryLabel block="blue" data-testid="label">
          <a href="#printmaking">Printmaking</a>
        </StoryLabel>
      </div>
    </div>,
  );
  expect(getComputedStyle(square()!).display).toBe("none");
  expect(link().element().getBoundingClientRect().left).toBeCloseTo(label().getBoundingClientRect().left, 0);
  expect(linkStyle().color).toBe("rgb(23, 23, 23)");
  await pressTab();
  await link().hover();
  expect(linkStyle()).toMatchObject({ outlineColor: "rgb(23, 23, 23)", textDecorationThickness: "2px" });
});

test("takes any colour a site names", async () => {
  await render(
    <>
      <style>{'[data-np-block="ceramics"] { --np-color-block: #d9a78b; }'}</style>
      <StoryLabel block="ceramics" data-testid="label">
        Ceramics
      </StoryLabel>
    </>,
  );
  expect(drawnSquare().backgroundColor).toBe("rgb(217, 167, 139)");
});

test("in the Bevy theme, spirits have their own colours", async () => {
  await render(
    <div data-np-theme="bevy">
      <StoryLabel block="vermouth" data-testid="label">
        Vermouth
      </StoryLabel>
    </div>,
  );
  expect(drawnSquare().backgroundColor).toBe("rgb(179, 170, 223)");
});

test("in text from right to left, the square is on the right", async () => {
  await render(
    <div dir="rtl">
      <StoryLabel block="blue" data-testid="label">
        <a href="#printmaking">طباعة</a>
      </StoryLabel>
    </div>,
  );
  const { right } = label().getBoundingClientRect();
  expect(right - link().element().getBoundingClientRect().right).toBeGreaterThan(15);
});

test("the server's HTML has everything, and React takes it over without changes", async () => {
  const element = (
    <StoryLabel block="blue">
      <a href="#printmaking">Printmaking</a>
    </StoryLabel>
  );
  const container = document.createElement("div");
  container.innerHTML = renderToString(element);
  document.body.append(container);
  const html = container.innerHTML;
  expect(container.textContent).toBe("Printmaking");

  const onRecoverableError = vi.fn();
  const root = hydrateRoot(container, element, { onRecoverableError });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(container.innerHTML).toBe(html);
  root.unmount();
  container.remove();
});
