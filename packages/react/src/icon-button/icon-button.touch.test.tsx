import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { CloseIcon } from "../icons/index.ts";
import { IconButton } from "./index.ts";

test.each(["quiet", "text"] as const)("a tap leaves no line behind, %s", async (variant) => {
  await render(
    <IconButton label="Close" variant={variant}>
      <CloseIcon />
    </IconButton>,
  );
  expect(matchMedia("(hover: none)").matches).toBe(true);
  await page.getByRole("button").click();
  const line = getComputedStyle(page.getByRole("button").element(), "::after");
  expect(line.width).toBe("0px");
  expect(line.transitionProperty).toBe("none");
});
