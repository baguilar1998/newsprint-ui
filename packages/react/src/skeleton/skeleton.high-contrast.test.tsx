import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Skeleton } from "./index.ts";

test("the lines and the edge of a picture stay visible in high contrast mode", async () => {
  await render(
    <>
      <Skeleton />
      <Skeleton width={30} height={20} />
    </>,
  );
  const { backgroundColor } = getComputedStyle(document.documentElement);
  const line = document.querySelector(".np-skeleton-line") as Element;
  const picture = document.querySelector(".np-skeleton-picture") as Element;
  expect(getComputedStyle(line, "::before").backgroundColor).not.toBe(backgroundColor);
  expect(getComputedStyle(picture).outlineStyle).toBe("solid");
  expect(getComputedStyle(picture).outlineColor).not.toBe(backgroundColor);
});
