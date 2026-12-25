import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { SkipLink, type SkipLinkProps } from "./index.ts";

const link = () => page.getByRole("link").element();

function isOnTop(element: Element) {
  const { left, top, width, height } = element.getBoundingClientRect();
  return document.elementFromPoint(left + width / 2, top + height / 2) === element;
}

const overflow = () => document.documentElement.scrollWidth - window.innerWidth;

function Page(props: SkipLinkProps) {
  return (
    <>
      <SkipLink {...props} />
      <header style={{ position: "fixed", inset: "0 0 auto", zIndex: 100, height: 200, background: "white" }}>
        <button type="button">Menu</button>
      </header>
      <main id="content" tabIndex={-1} style={{ marginTop: 300 }}>
        <button type="button">In the story</button>
      </main>
    </>
  );
}

test("is hidden until it gets focus, and then lies above everything", async () => {
  await render(<Page />);
  await expect.element(page.getByRole("link", { name: "Skip to content" })).toBeInTheDocument();
  expect(isOnTop(link())).toBe(false);

  await pressTab();
  await expect.element(page.getByRole("link")).toHaveFocus();
  expect(isOnTop(link())).toBe(true);
  expect(getComputedStyle(link())).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineOffset: "3px" });

  await pressTab();
  await expect.element(page.getByRole("button", { name: "Menu" })).toHaveFocus();
  expect(isOnTop(link())).toBe(false);
});

test("Enter moves focus to the content, and Tab goes on from there", async () => {
  await render(<Page />);
  await pressTab();
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("main")).toHaveFocus();
  await pressTab();
  await expect.element(page.getByRole("button", { name: "In the story" })).toHaveFocus();
});

test("its words and its target can be replaced", async () => {
  await render(<SkipLink href="#recette">Aller à la recette</SkipLink>);
  await expect.element(page.getByRole("link", { name: "Aller à la recette" })).toHaveAttribute("href", "#recette");
});

test("is at least 44px high and wide, even with one letter", async () => {
  await render(<SkipLink>A</SkipLink>);
  const { width, height } = link().getBoundingClientRect();
  expect(width).toBeGreaterThanOrEqual(44);
  expect(height).toBeGreaterThanOrEqual(44);
});

test("long words stay on the screen, also when text is twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await render(
    <Page>Skip the menu, the search box and all the categories, and go straight to the story of today</Page>,
  );
  expect(overflow()).toBeLessThanOrEqual(0);

  await pressTab();
  await expect.element(page.getByRole("link")).toHaveFocus();
  const { left, right } = link().getBoundingClientRect();
  expect(left).toBeGreaterThanOrEqual(0);
  expect(right).toBeLessThanOrEqual(window.innerWidth);
  expect(link().scrollWidth).toBeLessThanOrEqual(link().clientWidth);
  expect(overflow()).toBeLessThanOrEqual(0);
  document.documentElement.style.fontSize = "";
});
