import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Text } from "../text/index.ts";
import { Spinner } from "./index.ts";

const States = ({ block }: { block?: string }) => (
  <div style={{ display: "grid", justifyItems: "start", gap: 24, padding: 24 }}>
    <Text size="small">
      <Spinner loadingText="Searching the archive…" />
    </Text>
    <Text>
      <Spinner loadingText="Searching the archive…" />
    </Text>
    <Spinner style={{ "--np-spinner-size": "6rem" } as object} />
    <Spinner variant="print" loadingText="Preparing your picture…" />
    <Spinner variant="print" block={block} loadingText="Loading more prints…" />
  </div>
);

test.each([
  ["default", "light", "pink"],
  ["default", "dark", "orange"],
  ["bevy", "light", "whiskey"],
  ["bevy", "dark", "gin"],
])("%s theme, %s", async (theme, scheme, block) => {
  await page.viewport(390, 1400);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 390 }}>
      <States block={block} />
      <div data-np-block={block}>
        <States />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect
    .poll(() => getComputedStyle(document.querySelector(".np-spinner-art") as Element).visibility)
    .toBe("visible");
  await expect(page.getByTestId("picture")).toMatchScreenshot(`spinner-${theme}-${scheme}`);
});
