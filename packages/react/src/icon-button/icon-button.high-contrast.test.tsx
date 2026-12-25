import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { CloseIcon } from "../icons/index.ts";
import { IconButton } from "./index.ts";

const element = (name: string) => page.getByRole("button", { name, exact: true }).element();
const strokeOf = (name: string) => getComputedStyle(element(name).querySelector("svg")!).stroke;

test("edges, icon, focus, selected and disabled stay visible in high contrast mode", async () => {
  await render(
    <>
      <IconButton label="Close">
        <CloseIcon />
      </IconButton>
      <IconButton label="Selected" aria-pressed>
        <CloseIcon />
      </IconButton>
      <IconButton label="Disabled" disabled>
        <CloseIcon />
      </IconButton>
    </>,
  );
  const plain = getComputedStyle(element("Close"));
  expect(plain.borderTopWidth).toBe("1px");
  expect(plain.borderTopColor).not.toBe(plain.backgroundColor);
  expect(strokeOf("Close")).not.toBe(plain.backgroundColor);
  expect(getComputedStyle(element("Selected")).backgroundColor).not.toBe(plain.backgroundColor);
  expect(strokeOf("Selected")).not.toBe(getComputedStyle(element("Selected")).backgroundColor);
  expect(strokeOf("Disabled")).not.toBe(strokeOf("Close"));

  await userEvent.tab();
  expect(plain.outlineStyle).toBe("solid");
});
