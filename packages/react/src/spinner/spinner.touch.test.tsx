import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Spinner } from "./index.ts";

const find = (selector: string) => document.querySelector(selector) as Element;

test.each(["shapes", "print"] as const)(
  "%s stand still for people who ask for less motion, and still wait before they show",
  async (variant) => {
    expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
    await render(<Spinner variant={variant} />);
    expect(getComputedStyle(find(".np-spinner-art")).visibility).toBe("hidden");
    await expect.poll(() => document.getAnimations()).toEqual([]);
    expect(getComputedStyle(find(".np-spinner-art")).visibility).toBe("visible");
  },
);

test("one finished print is there, and not the other", async () => {
  await render(<Spinner variant="print" />);
  const [first, second] = [...document.querySelectorAll(".np-spinner-print")];
  expect(getComputedStyle(first!).clipPath).toBe("none");
  expect(getComputedStyle(second!).clipPath).toBe("inset(0px 100% 0px 0px)");
});

test("hidden words show, because a still picture does not say that something is happening", async () => {
  await render(<Spinner hideText />);
  expect(find(".np-spinner-words").getBoundingClientRect().width).toBeGreaterThan(40);
});
