import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Button } from "./index.ts";

const line = () => getComputedStyle(page.getByRole("button").element(), "::after");

test("a tap leaves no hover line behind", async () => {
  await render(<Button hover="line">Save</Button>);
  expect(matchMedia("(hover: none)").matches).toBe(true);
  await page.getByRole("button").click();
  expect(line().width).toBe("0px");
});

test("nothing moves for people who ask for less movement", async () => {
  await render(<Button hover="line">Save</Button>);
  expect(line().transitionProperty).toBe("none");
});
