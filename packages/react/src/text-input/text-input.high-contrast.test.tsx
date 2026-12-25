import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextInput } from "./index.ts";

const styleOf = (name: string) => getComputedStyle(page.getByRole("textbox", { name }).element());

function systemColor(name: string) {
  const probe = document.body.appendChild(document.createElement("i"));
  probe.style.color = name;
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}

test("a disabled input uses the reader's colour for what is not available", async () => {
  await render(
    <>
      <TextInput aria-label="Open" />
      <TextInput aria-label="Closed" disabled value="berlin-blue" />
    </>,
  );
  const grey = systemColor("GrayText");
  expect(styleOf("Closed")).toMatchObject({ color: grey, borderTopColor: grey });
  expect(styleOf("Open").borderTopColor).not.toBe(grey);
});

test("focus shows on the input, and on the whole box around a fixed character", async () => {
  await render(
    <>
      <TextInput aria-label="Title" />
      <TextInput aria-label="Username" before="@" />
    </>,
  );
  await userEvent.tab();
  expect(styleOf("Title")).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
  await userEvent.tab();
  const box = getComputedStyle(page.getByRole("textbox", { name: "Username" }).element().parentElement as Element);
  expect(box).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", borderTopStyle: "solid" });
  expect(box.outlineColor).not.toBe(box.backgroundColor);
});
