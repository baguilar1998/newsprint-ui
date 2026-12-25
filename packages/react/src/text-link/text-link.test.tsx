import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Text } from "../text/index.ts";
import { linkClass, TextLink } from "./index.ts";

const link = () => page.getByRole("link");
const styleOf = () => getComputedStyle(link().element());

test("Tab reaches it, focus is visible, and Enter follows it", async () => {
  const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
  await render(
    <TextLink href="#blue" onClick={onClick}>
      Prussian blue
    </TextLink>,
  );
  await pressTab();
  await expect.element(link()).toHaveFocus();
  expect(styleOf()).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineColor: "rgb(27, 79, 216)" });
  await userEvent.keyboard("{Enter}");
  expect(onClick).toHaveBeenCalledTimes(1);
});

test("is always underlined, and the line grows on hover", async () => {
  await render(<TextLink href="#blue">Prussian blue</TextLink>);
  expect(styleOf()).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "1px" });
  await link().hover();
  expect(styleOf().textDecorationThickness).toBe("2px");
});

test("keeps the font and colour of the words around it", async () => {
  await render(
    <Text size="small" tone="soft">
      From <TextLink href="#met">the Met</TextLink>
    </Text>,
  );
  const around = getComputedStyle(page.getByRole("paragraph").element());
  expect(styleOf()).toMatchObject({ color: around.color, fontSize: around.fontSize, fontFamily: around.fontFamily });
});

test("standing alone it is at least 44px high and wide", async () => {
  await render(
    <TextLink variant="standalone" href="#a">
      A
    </TextLink>,
  );
  const { width, height } = link().element().getBoundingClientRect();
  expect(width).toBeGreaterThanOrEqual(44);
  expect(height).toBeGreaterThanOrEqual(44);
});

test("a link to a new tab says so, in words you can replace", async () => {
  const { rerender } = await render(
    <TextLink href="#terms" target="_blank">
      Terms
    </TextLink>,
  );
  await expect.element(link()).toHaveAccessibleName("Terms (opens in a new tab)");
  await rerender(
    <TextLink href="#terms" target="_blank" newTabText="(nouvel onglet)">
      Terms
    </TextLink>,
  );
  await expect.element(link()).toHaveAccessibleName("Terms (nouvel onglet)");
  await rerender(<TextLink href="#terms">Terms</TextLink>);
  await expect.element(link()).toHaveAccessibleName("Terms");
});

test("a router's link can look the same", async () => {
  await render(
    <a className={linkClass({ variant: "standalone", className: "mine" })} href="#shows">
      See all shows
    </a>,
  );
  expect(link().element()).toHaveClass("np-link", "np-link-standalone", "mine");
  expect(link().element().getBoundingClientRect().height).toBe(44);
});

test("standing alone, long words wrap with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await render(
    <div style={{ width: 288 }}>
      <TextLink variant="standalone" href="#shows">
        See all shows in the Harbour Print Room this winter
      </TextLink>
    </div>,
  );
  const element = link().element();
  expect(element.getBoundingClientRect().width).toBeLessThanOrEqual(288);
  expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
  document.documentElement.style.fontSize = "";
});

test("the hidden words about a new tab take no space", async () => {
  await render(
    <div style={{ width: 150 }}>
      <TextLink href="#terms" target="_blank">
        Terms
      </TextLink>
    </div>,
  );
  const words = document.createRange();
  words.selectNodeContents(link().element().firstChild!);
  expect(link().element().getBoundingClientRect().width).toBeCloseTo(words.getBoundingClientRect().width, 0);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
});

test("on a block it takes the block's colours, also in dark", async () => {
  await render(
    <div data-np-scheme="dark">
      <div data-np-block="blue">
        <Text>
          From <TextLink href="#series">a series</TextLink>
        </Text>
      </div>
    </div>,
  );
  expect(styleOf().color).toBe("rgb(23, 23, 23)");
  await pressTab();
  expect(styleOf().outlineColor).toBe("rgb(23, 23, 23)");
});
