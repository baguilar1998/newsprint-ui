import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Drawer } from "./index.ts";

test("its edge is visible in high contrast mode", async () => {
  await render(<Drawer title="Menu" open />);
  const { outlineStyle, outlineWidth, outlineColor, backgroundColor } = getComputedStyle(
    document.querySelector("dialog")!,
  );
  expect(outlineStyle).toBe("solid");
  expect(outlineWidth).toBe("1px");
  expect(outlineColor).not.toBe(backgroundColor);
});
