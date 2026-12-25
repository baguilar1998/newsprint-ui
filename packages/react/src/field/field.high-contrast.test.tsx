import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextInput } from "../text-input/index.ts";
import { Field } from "./index.ts";

test("the box and the icon of a mistake stay visible in high contrast mode", async () => {
  await render(
    <>
      <Field label="Fine">
        <TextInput />
      </Field>
      <Field label="Wrong" error="Write a title.">
        <TextInput />
      </Field>
    </>,
  );
  const styleOf = (name: string) => getComputedStyle(page.getByRole("textbox", { name }).element());
  for (const name of ["Fine", "Wrong"]) {
    expect(styleOf(name).borderTopStyle).toBe("solid");
    expect(styleOf(name).borderTopColor).not.toBe(styleOf(name).backgroundColor);
  }
  expect(styleOf("Fine").borderTopWidth).toBe("1px");
  expect(styleOf("Wrong").borderTopWidth).toBe("2px");
  const icon = document.querySelector(".np-notice-icon") as Element;
  expect(getComputedStyle(icon).stroke).not.toBe(styleOf("Wrong").backgroundColor);
});
