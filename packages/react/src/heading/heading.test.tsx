import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { TextLink } from "../text-link/index.ts";
import { Heading, type HeadingSize, headingClass } from "./index.ts";

const heading = (name: string, level?: number) => page.getByRole("heading", { name, level }).element();

test("each level is a real heading, and picks a size", async () => {
  await render(
    <>
      <Heading level={1}>Title</Heading>
      <Heading>Section</Heading>
      <Heading level={3}>Story</Heading>
    </>,
  );
  expect(heading("Title", 1)).toHaveClass("np-heading-title");
  expect(heading("Section", 2)).toHaveClass("np-heading-heading");
  expect(heading("Story", 3)).toHaveClass("np-heading-large");
});

test("size changes the look but not the level", async () => {
  await render(
    <Heading level={2} size="lead">
      Lead story
    </Heading>,
  );
  expect(getComputedStyle(heading("Lead story", 2)).fontWeight).toBe("800");
});

test("a headline link has a press area of 46px, and underlines on hover", async () => {
  await render(
    <div style={{ paddingBlock: 40 }}>
      <Heading level={3}>
        <a href="#story">Slow Looms</a>
      </Heading>
    </div>,
  );
  const link = page.getByRole("link").element();
  const { top, height, left } = heading("Slow Looms").getBoundingClientRect();
  const middle = top + height / 2;
  expect(height).toBeLessThan(44);
  expect(document.elementFromPoint(left + 5, middle - 22)).toBe(link);
  expect(document.elementFromPoint(left + 5, middle + 22)).toBe(link);
  expect(document.elementFromPoint(left + 5, middle + 25)).not.toBe(link);

  expect(getComputedStyle(link).textDecorationLine).toBe("none");
  await page.getByRole("link").hover();
  expect(getComputedStyle(link).textDecorationLine).toBe("underline");
});

test("a text link inside a heading stays underlined, and does not cover the other words", async () => {
  await render(
    <Heading>
      More about <TextLink href="#blue">blue</TextLink>
    </Heading>,
  );
  const link = page.getByRole("link").element();
  const { left, top } = heading("More about blue").getBoundingClientRect();
  expect(getComputedStyle(link).textDecorationLine).toBe("underline");
  expect(document.elementFromPoint(left + 5, top + 10)).not.toBe(link);
});

test("long words break instead of leaving a narrow space", async () => {
  await render(
    <div style={{ width: 200 }}>
      <Heading level={1}>Donaudampfschifffahrtsgesellschaft</Heading>
    </div>,
  );
  const element = heading("Donaudampfschifffahrtsgesellschaft");
  expect(element.scrollWidth).toBeLessThanOrEqual(200);
});

test("a headline link gets a visible focus outline", async () => {
  await render(
    <Heading level={3}>
      <a href="#story">Slow Looms</a>
    </Heading>,
  );
  await pressTab();
  await expect.element(page.getByRole("link")).toHaveFocus();
  expect(getComputedStyle(page.getByRole("link").element())).toMatchObject({
    outlineStyle: "solid",
    outlineWidth: "3px",
    outlineOffset: "3px",
    outlineColor: "rgb(27, 79, 216)",
  });
});

test.each<HeadingSize>(["title", "display", "lead", "heading", "large"])(
  "on a phone, %s grows with the reader's own text size and still fits",
  async (size) => {
    await render(
      <div style={{ width: 288 }}>
        <Heading size={size}>What the number under a print tells you</Heading>
      </div>,
    );
    const element = heading("What the number under a print tells you");
    const fontSize = () => Number.parseFloat(getComputedStyle(element).fontSize);
    const before = fontSize();
    document.documentElement.style.fontSize = "200%";
    expect(fontSize()).toBeCloseTo(before * 2, 0);
    expect(element.scrollWidth).toBeLessThanOrEqual(288);
    document.documentElement.style.fontSize = "";
  },
);

test.each([
  ["default", "light", "rgb(23, 23, 23)", "Besley"],
  ["default", "dark", "rgb(242, 241, 238)", "Besley"],
  ["bevy", "light", "rgb(26, 26, 28)", "Libre Franklin"],
  ["bevy", "dark", "rgb(241, 241, 243)", "Libre Franklin"],
])("colour and font in the %s theme, %s", async (theme, scheme, color, font) => {
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme}>
      <Heading>Slow Looms</Heading>
      <div data-np-block>
        <Heading>On a block</Heading>
      </div>
    </div>,
  );
  const style = getComputedStyle(heading("Slow Looms"));
  expect(style.color).toBe(color);
  expect(style.fontFamily).toContain(font);
  expect(getComputedStyle(heading("On a block")).color).toBe(
    theme === "default" ? "rgb(23, 23, 23)" : "rgb(26, 26, 28)",
  );
});

test("another element can look like a heading", () => {
  expect(headingClass({ size: "large", className: "mine" })).toBe("np-heading np-heading-large mine");
});
