import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Spinner } from "./index.ts";

test.each(["ink", "line", "block"])("the %s shapes stay visible in high contrast mode", async (name) => {
  await render(<Spinner />);
  const { backgroundColor } = getComputedStyle(document.documentElement);
  const { fill } = getComputedStyle(document.querySelector(`.np-spinner-${name}`) as Element);
  expect(fill).not.toBe(backgroundColor);
});
