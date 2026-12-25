import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { Text } from "../text/index.ts";
import * as icons from "./index.ts";

const { AlertIcon, ShareIcon } = icons;
const box = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, width: 360, padding: 16 } as const;

function Icons() {
  return (
    <>
      {Object.entries(icons).map(([name, Icon]) => (
        <Icon key={name} width="40" height="40" />
      ))}
      <Button>
        <ShareIcon />
        Share
      </Button>
      <Text size="base">
        <AlertIcon /> Closed today
      </Text>
    </>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={box}>
        <Icons />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Icons />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`icons-${theme}-${scheme}`);
});
