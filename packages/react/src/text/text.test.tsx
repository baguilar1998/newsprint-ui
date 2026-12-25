import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Text, type TextSize, textClass } from "./index.ts";

const styleOf = (words: string) => getComputedStyle(page.getByText(words).element());

test("is a paragraph in the reading font", async () => {
  await render(<Text>A deep blue</Text>);
  expect(page.getByText("A deep blue").element().tagName).toBe("P");
  expect(styleOf("A deep blue").fontFamily).toContain("Source Serif 4");
});

test.each<[TextSize, string]>([
  ["large", "Source Serif 4"],
  ["reading", "Source Serif 4"],
  ["base", "Archivo"],
  ["small", "Archivo"],
])("%s uses %s", async (size, font) => {
  await render(<Text size={size}>A deep blue</Text>);
  expect(styleOf("A deep blue").fontFamily).toContain(font);
});

test.each([
  ["default", "light", "rgb(91, 91, 88)"],
  ["default", "dark", "rgb(171, 170, 165)"],
  ["bevy", "light", "rgb(92, 93, 98)"],
  ["bevy", "dark", "rgb(171, 173, 179)"],
])("soft text in the %s theme, %s", async (theme, scheme, color) => {
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme}>
      <Text tone="soft">Until 28 February</Text>
    </div>,
  );
  expect(styleOf("Until 28 February").color).toBe(color);
});

test("soft text on a block is as dark as the rest", async () => {
  await render(
    <div data-np-scheme="dark">
      <div data-np-block="blue">
        <Text tone="soft">Until 28 February</Text>
      </div>
    </div>,
  );
  expect(styleOf("Until 28 February").color).toBe("rgb(23, 23, 23)");
});

test("lines are never wider than 640px, and grow with the reader's own text size", async () => {
  await render(
    <div style={{ width: 1500 }}>
      <Text>{"A deep blue ".repeat(40)}</Text>
    </div>,
  );
  const width = () => page.getByRole("paragraph").element().getBoundingClientRect().width;
  expect(width()).toBe(640);
  document.documentElement.style.fontSize = "200%";
  expect(width()).toBe(1280);
  document.documentElement.style.fontSize = "";
});

test("a very long word breaks in a narrow space, also with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  await render(
    <div style={{ width: 288 }}>
      <Text size="large">Donaudampfschifffahrtsgesellschaft</Text>
    </div>,
  );
  const element = page.getByRole("paragraph").element();
  expect(element.scrollWidth).toBeLessThanOrEqual(288);
  document.documentElement.style.fontSize = "";
});

test("another element can look like text", () => {
  expect(textClass({ size: "small", tone: "soft", className: "mine" })).toBe("np-text np-text-small np-text-soft mine");
});
