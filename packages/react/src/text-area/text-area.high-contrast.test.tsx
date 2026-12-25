import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextArea } from "./index.ts";

test("the box, an error and a disabled box can be told apart in high contrast mode", async () => {
  await render(
    <>
      <p style={{ color: "GrayText" }}>Grey</p>
      <TextArea aria-label="Usual" />
      <TextArea aria-label="Wrong" aria-invalid />
      <TextArea aria-label="Disabled" disabled />
    </>,
  );
  const grey = getComputedStyle(page.getByText("Grey").element()).color;
  const styleOf = (name: string) => getComputedStyle(page.getByRole("textbox", { name }).element());
  expect(styleOf("Usual").borderTopColor).not.toBe(styleOf("Usual").backgroundColor);
  expect(styleOf("Usual").borderTopColor).not.toBe(grey);
  expect(styleOf("Wrong").borderTopWidth).toBe("2px");
  expect(styleOf("Disabled")).toMatchObject({ color: grey, borderTopColor: grey });
});
