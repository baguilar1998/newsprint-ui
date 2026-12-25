import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Button } from "../button/index.ts";
import { Text } from "../text/index.ts";
import * as icons from "./index.ts";

const { CheckIcon, ShareIcon } = icons;
const widthOf = (id: string) => page.getByTestId(id).element().getBoundingClientRect().width;

test.each(Object.entries(icons))("%s is hidden from screen readers until it has a name", async (_, Icon) => {
  const { rerender } = await render(<Icon data-testid="icon" />);
  const icon = page.getByTestId("icon");
  await expect.element(icon).toHaveAttribute("aria-hidden", "true");
  expect(page.getByRole("img").elements()).toHaveLength(0);

  await rerender(<Icon data-testid="icon" aria-label="Included" />);
  await expect.element(page.getByRole("img", { name: "Included" })).toBeVisible();
  await expect.element(icon).not.toHaveAttribute("aria-hidden");
});

test("another element can name it", async () => {
  await render(
    <>
      <span id="guide">Audio guide</span>
      <CheckIcon aria-labelledby="guide" />
    </>,
  );
  await expect.element(page.getByRole("img", { name: "Audio guide" })).toBeVisible();
});

test.each(Object.entries(icons))("%s stays inside its 24px grid", async (_, Icon) => {
  await render(<Icon data-testid="icon" width="240" height="240" />);
  const icon = page.getByTestId("icon").element() as SVGSVGElement;
  expect(icon.getAttribute("viewBox")).toBe("0 0 24 24");
  for (const shape of icon.querySelectorAll<SVGGraphicsElement>("path, circle")) {
    const { x, y, width, height } = shape.getBBox();
    expect(Math.min(x, y)).toBeGreaterThanOrEqual(1);
    expect(Math.max(x + width, y + height)).toBeLessThanOrEqual(23);
  }
});

test("its size follows the text, also when the reader makes text larger", async () => {
  await render(
    <>
      <Text size="small">
        <CheckIcon data-testid="small" />
      </Text>
      <Text size="base">
        <CheckIcon data-testid="base" />
      </Text>
    </>,
  );
  expect(widthOf("small")).toBeCloseTo(18.75, 1);
  expect(widthOf("base")).toBeCloseTo(21.25, 1);
  document.documentElement.style.fontSize = "200%";
  expect(widthOf("base")).toBeCloseTo(42.5, 1);
  document.documentElement.style.fontSize = "";
});

test("its size and line can be changed", async () => {
  await render(<CheckIcon data-testid="icon" width="48" height="48" strokeWidth="1" />);
  expect(widthOf("icon")).toBe(48);
  expect(getComputedStyle(page.getByTestId("icon").element()).strokeWidth).toBe("1px");
});

test("takes the colour of the words around it, and adds nothing to a button's name", async () => {
  await render(
    <Button variant="main">
      <ShareIcon data-testid="icon" />
      Share
    </Button>,
  );
  expect(getComputedStyle(page.getByTestId("icon").element()).stroke).toBe("rgb(255, 255, 255)");
  await expect.element(page.getByRole("button")).toHaveAccessibleName("Share");
});
