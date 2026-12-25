import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Text, type TextSize } from "./index.ts";

const stack = { display: "grid", gap: 16, padding: 16 } as const;
const sizes: TextSize[] = ["large", "reading", "base", "small"];

function Texts() {
  return sizes.map((size) => (
    <div key={size}>
      <Text size={size}>The pigment was stronger than indigo, and far cheaper than lapis lazuli.</Text>
      <Text size={size} tone="soft">
        Berlin, about 1706
      </Text>
    </div>
  ));
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 1200);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={stack}>
        <Texts />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={stack}>
        <Texts />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`text-${theme}-${scheme}`);
});
