import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { SearchField } from "./index.ts";

test("a tap on a suggestion chooses it, and the keyboard of the phone stays", async () => {
  const onSubmit = vi.fn();
  await render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(new FormData(event.currentTarget).get("q"));
      }}
    >
      <SearchField aria-label="Search" name="q" suggestions={[{ text: "Hokusai" }, { text: "waves" }]} />
    </form>,
  );
  expect(matchMedia("(pointer: coarse)").matches).toBe(true);
  const box = page.getByRole("combobox");
  await userEvent.type(box, "w");
  await page.getByRole("option", { name: "waves" }).click();
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith("waves");
  await expect.element(box).toHaveFocus();
  expect(box.element()).toHaveAttribute("enterkeyhint", "search");
});
