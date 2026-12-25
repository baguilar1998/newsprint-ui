import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { SkipLink } from "./index.ts";

test.each([
  ["default", "light", undefined],
  ["default", "dark", undefined],
  ["default", "light", "blue"],
  ["bevy", "light", undefined],
  ["bevy", "dark", undefined],
  ["bevy", "light", "gin"],
])("%s theme, %s, block: %s", async (theme, scheme, block) => {
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme}>
      <div data-testid="picture" data-np-block={block} style={{ width: 240, padding: 16 }}>
        <SkipLink style={{ position: "static" }} />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await userEvent.tab();
  const name = ["skip-link", theme, scheme, block].filter(Boolean).join("-");
  await expect(page.getByTestId("picture")).toMatchScreenshot(name);
});
