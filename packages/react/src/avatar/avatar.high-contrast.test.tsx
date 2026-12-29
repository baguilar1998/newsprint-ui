import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Avatar } from "./index.ts";

test("the square, its initials and focus stay clear in high contrast mode", async () => {
  await render(
    <a href="#ines">
      <Avatar alone name="Ines Calloway" />
    </a>,
  );
  const { backgroundColor } = getComputedStyle(document.documentElement);
  const square = getComputedStyle(document.querySelector(".np-avatar") as Element);
  expect(square.outlineStyle).toBe("solid");
  expect(square.outlineColor).not.toBe(backgroundColor);
  expect(square.color).not.toBe(backgroundColor);
  await pressTab();
  const link = getComputedStyle(page.getByRole("link").element());
  expect(link.outlineStyle).toBe("solid");
  expect(link.outlineColor).not.toBe(backgroundColor);
});
