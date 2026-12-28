import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Skeleton } from "./index.ts";

test("stands still for people who ask for less motion, and still waits before it shows", async () => {
  expect(matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true);
  await render(<Skeleton />);
  const { visibility, opacity } = getComputedStyle(document.querySelector(".np-skeleton") as Element);
  expect({ visibility, opacity }).toEqual({ visibility: "hidden", opacity: "1" });
  await expect.poll(() => document.getAnimations()).toEqual([]);
  expect(getComputedStyle(document.querySelector(".np-skeleton") as Element).visibility).toBe("visible");
});
