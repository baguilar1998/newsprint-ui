import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Button } from "./index.ts";

const styleOf = (name: string) => getComputedStyle(page.getByRole("button", { name }).element());

test("edges, focus, selected and disabled stay visible in high contrast mode", async () => {
  await render(
    <>
      <Button>Save</Button>
      <Button aria-pressed>Saved</Button>
      <Button disabled>Sold out</Button>
    </>,
  );
  const plain = styleOf("Save");
  expect(plain.borderTopWidth).toBe("1px");
  expect(plain.borderTopColor).not.toBe(plain.backgroundColor);
  expect(styleOf("Saved").backgroundColor).not.toBe(plain.backgroundColor);
  expect(styleOf("Sold out").color).not.toBe(plain.color);

  await userEvent.tab();
  expect(styleOf("Save").outlineStyle).toBe("solid");
});
