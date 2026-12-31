import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Footnote } from "./index.ts";

test("its edge, the line under a word and the focus are visible in high contrast mode", async () => {
  await render(
    <p>
      Prints called <Footnote word="ukiyo-e">Pictures of the floating world.</Footnote>
    </p>,
  );
  const word = document.querySelector("label")!;
  expect(getComputedStyle(word).textDecorationLine).toBe("underline");
  await userEvent.tab();
  expect(getComputedStyle(word).outlineStyle).toBe("solid");
  await userEvent.keyboard("{Enter}");
  const note = getComputedStyle(page.getByRole("note").element());
  expect(note.borderStyle).toBe("solid");
  expect(note.borderColor).not.toBe(note.backgroundColor);
});
