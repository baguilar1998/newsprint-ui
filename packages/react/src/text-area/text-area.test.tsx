import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import WordCount from "./examples/word-count.tsx";
import { TextArea } from "./index.ts";

test("keeps line breaks and grows only downwards when dragged", async () => {
  await render(<TextArea aria-label="Letter" />);
  const area = page.getByRole("textbox");
  await area.click();
  await userEvent.keyboard("Dear editor,{Enter}Blue");
  await expect.element(area).toHaveValue("Dear editor,\nBlue");
  expect(getComputedStyle(area.element()).resize).toBe("vertical");
});

test("the number of rows can be changed", async () => {
  await render(
    <>
      <TextArea aria-label="Usual" />
      <TextArea aria-label="Large" rows={8} />
    </>,
  );
  const height = (name: string) => page.getByRole("textbox", { name }).element().getBoundingClientRect().height;
  expect(height("Large")).toBeGreaterThan(height("Usual") * 1.7);
});

test("an error can follow the words while they are typed", async () => {
  await render(<WordCount />);
  const area = page.getByRole("textbox", { name: "Summary" });
  await area.fill("One two three four five six seven eight nine ten eleven");
  await expect.element(area).toHaveAccessibleDescription("Take out 1 word. No more than 10 words.");
});

test("a form reset brings the first words back", async () => {
  await render(
    <form aria-label="Letter">
      <TextArea name="letter" aria-label="Letter" defaultValue="Dear editor," />
    </form>,
  );
  const area = page.getByRole("textbox");
  await area.fill("Blue");
  (page.getByRole("form").element() as HTMLFormElement).reset();
  await expect.element(area).toHaveValue("Dear editor,");
});

test("looks different when it is read only or disabled, and the keyboard skips only the disabled one", async () => {
  await render(
    <>
      <TextArea aria-label="Disabled" disabled defaultValue="Blue" />
      <TextArea aria-label="Read only" readOnly defaultValue="Blue" />
      <TextArea aria-label="Usual" defaultValue="Blue" />
    </>,
  );
  const styleOf = (name: string) => getComputedStyle(page.getByRole("textbox", { name }).element());
  await userEvent.tab();
  await expect.element(page.getByRole("textbox", { name: "Read only" })).toHaveFocus();
  expect(styleOf("Disabled").cursor).toBe("not-allowed");
  expect(styleOf("Disabled").color).not.toBe(styleOf("Usual").color);
  expect(styleOf("Read only").backgroundColor).not.toBe(styleOf("Usual").backgroundColor);
});

test("long words and large text stay inside", async () => {
  await render(
    <div style={{ width: 288, "--np-text-base": "2rem" } as object}>
      <TextArea aria-label="Letter" defaultValue="Donaudampfschifffahrtsgesellschaftskapitän" />
    </div>,
  );
  const area = page.getByRole("textbox").element();
  expect(area.getBoundingClientRect().width).toBeLessThanOrEqual(288);
  expect(area.scrollWidth).toBeLessThanOrEqual(area.clientWidth);
});
