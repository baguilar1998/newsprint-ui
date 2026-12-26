import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Select } from "./index.ts";

test("a phone keeps its own picker", async () => {
  await render(
    <Select aria-label="Section">
      <option>Books</option>
    </Select>,
  );
  expect(matchMedia("(pointer: coarse)").matches).toBe(true);
  expect(getComputedStyle(page.getByRole("combobox").element()).appearance).toBe("none");
});
