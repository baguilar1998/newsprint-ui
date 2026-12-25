import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Button } from "../button/index.ts";
import { TextLink } from "../text-link/index.ts";
import { TagList } from "./index.ts";

test("is a list with a name, and leaves out empty places", async () => {
  await render(
    <TagList aria-label="Topics">
      <TextLink href="#hokusai">Hokusai</TextLink>
      {null}
      {false}
      <TextLink href="#pigments">Pigments</TextLink>
    </TagList>,
  );
  const list = page.getByRole("list", { name: "Topics" });
  await expect.element(list).toBeVisible();
  expect(list.getByRole("listitem").elements()).toHaveLength(2);
  expect(list.element()).toHaveAttribute("role", "list");
});

test("each link is at least 44px high and wide, also when it is one letter", async () => {
  await render(
    <TagList>
      <TextLink href="#a">A</TextLink>
      <TextLink href="#pigments">Pigments</TextLink>
    </TagList>,
  );
  for (const link of page.getByRole("link").elements()) {
    const { width, height } = link.getBoundingClientRect();
    expect(width).toBeGreaterThanOrEqual(44);
    expect(height).toBeGreaterThanOrEqual(44);
  }
});

test("wraps in a narrow space, and breaks a very long word", async () => {
  await render(
    <div style={{ width: 160 }}>
      <TagList>
        <TextLink href="#a">Woodblock prints</TextLink>
        <TextLink href="#b">Donaudampfschifffahrtsgesellschaft</TextLink>
        <TextLink href="#c">Ink</TextLink>
      </TagList>
    </div>,
  );
  const list = page.getByRole("list").element();
  expect(list.scrollWidth).toBeLessThanOrEqual(160);
  const tops = page
    .getByRole("listitem")
    .elements()
    .map((item) => item.getBoundingClientRect().top);
  expect(new Set(tops).size).toBe(3);
});

test("stays inside a narrow space with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await render(
    <div style={{ width: 288 }}>
      <TagList>
        <TextLink href="#a">Woodblock prints</TextLink>
        <TextLink href="#b">Nineteenth century photography</TextLink>
      </TagList>
    </div>,
  );
  expect(page.getByRole("list").element().scrollWidth).toBeLessThanOrEqual(288);
  document.documentElement.style.fontSize = "";
});

test("Tab goes through links and buttons in order", async () => {
  await render(
    <TagList aria-label="Topics">
      <TextLink href="#a">Hokusai</TextLink>
      <Button variant="text">Prints</Button>
    </TagList>,
  );
  await pressTab();
  await expect.element(page.getByRole("link")).toHaveFocus();
  await pressTab();
  await expect.element(page.getByRole("button")).toHaveFocus();
});
