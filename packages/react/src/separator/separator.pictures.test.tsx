import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { Heading } from "../heading/index.ts";
import { Text } from "../text/index.ts";
import { Separator } from "./index.ts";

const Separators = () => (
  <div style={{ display: "grid", gap: 24, padding: 16 }}>
    <Text size="base">Collection</Text>
    <Separator />
    <Text size="base">Shop</Text>
    <Text>The last ferry left without her.</Text>
    <Separator variant="squares" />
    <Text>In spring, a letter came.</Text>
    <Separator variant="double" />
    <Heading>Letters</Heading>
    <Text size="base" tone="soft" style={{ display: "flex", gap: 12 }}>
      <span>18 December</span>
      <Separator orientation="vertical" />
      <span>6 min read</span>
    </Text>
    <div style={{ display: "flex", gap: 12 }}>
      <Button>Save</Button>
      <Separator orientation="vertical" />
      <Button variant="text">Remove</Button>
    </div>
  </div>
);

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 1200);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 360 }}>
      <Separators />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Separators />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`separator-${theme}-${scheme}`);
});
