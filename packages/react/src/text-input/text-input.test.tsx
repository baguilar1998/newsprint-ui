import { createRef } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextInput } from "./index.ts";

const style = (element: Element) => getComputedStyle(element);

test("is 44px high and no smaller than 16px, so phones do not zoom in", async () => {
  await render(<TextInput aria-label="Title" />);
  const input = page.getByRole("textbox").element();
  expect(input.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  expect(Number.parseFloat(style(input).fontSize)).toBeGreaterThanOrEqual(16);
});

test("keyboard focus is easy to see", async () => {
  await render(<TextInput aria-label="Title" />);
  await userEvent.tab();
  const input = page.getByRole("textbox").element();
  expect(document.activeElement).toBe(input);
  expect(style(input).outlineStyle).toBe("solid");
  expect(style(input).outlineWidth).toBe("3px");
});

test("with a fixed character, the whole box shows focus and the character is not part of the answer", async () => {
  const ref = createRef<HTMLInputElement>();
  await render(<TextInput ref={ref} before="@" aria-label="Username" />);
  await userEvent.tab();
  await userEvent.keyboard("ines");
  const box = ref.current?.parentElement as HTMLElement;
  expect(style(box).outlineWidth).toBe("3px");
  expect(box.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  expect(ref.current?.value).toBe("ines");
  await expect.element(page.getByRole("textbox")).toHaveAccessibleName("Username");
});

test("a click on the fixed character starts typing", async () => {
  await render(<TextInput before="@" aria-label="Username" />);
  await page.getByText("@").click({ force: true });
  await expect.element(page.getByRole("textbox")).toHaveFocus();
});

test("an error is marked by a thicker line, and does not move the words", async () => {
  await render(
    <>
      <TextInput aria-label="Fine" />
      <TextInput aria-label="Wrong" aria-invalid />
    </>,
  );
  const [fine, wrong] = page
    .getByRole("textbox")
    .elements()
    .map((element) => style(element));
  expect(wrong?.borderLeftWidth).toBe("2px");
  const start = (box?: CSSStyleDeclaration) =>
    Number.parseFloat(box?.borderLeftWidth ?? "") + Number.parseFloat(box?.paddingLeft ?? "");
  expect(start(wrong)).toBe(start(fine));
});

test("every type of input is drawn in the same box", async () => {
  const types = ["text", "email", "password", "search", "tel", "url", "number", "date", "file"];
  await render(types.map((type) => <TextInput key={type} type={type} data-testid={type} aria-label={type} />));
  for (const type of types) {
    const input = page.getByTestId(type).element();
    expect(input.getBoundingClientRect().height, type).toBeGreaterThanOrEqual(44);
    expect(input.getBoundingClientRect().height, type).toBeLessThanOrEqual(50);
    expect(style(input).borderTopWidth, type).toBe("1px");
  }
});

test("an error does not move a fixed character either", async () => {
  await render(
    <>
      <TextInput aria-label="Fine" before="@" />
      <TextInput aria-label="Wrong" before="@" aria-invalid />
    </>,
  );
  const [fine, wrong] = page
    .getByRole("textbox")
    .elements()
    .map((element) => element.getBoundingClientRect().left);
  expect(wrong).toBe(fine);
});
