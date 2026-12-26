import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import Basic from "./examples/basic.tsx";
import LongPath from "./examples/long-path.tsx";

function Paths() {
  return (
    <div style={{ padding: 16 }}>
      <Basic />
      <LongPath />
    </div>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 360 }}>
      <Paths />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Paths />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`breadcrumbs-${theme}-${scheme}`);
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 360, padding: 16 }}>
      <Basic />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await page.getByRole("link", { name: "Prints" }).hover();
  await expect(page.getByTestId("picture")).toMatchScreenshot("breadcrumbs-focus-hover");
});
