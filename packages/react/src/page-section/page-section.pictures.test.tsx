import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Text } from "../text/index.ts";
import { PageSection } from "./index.ts";

const words = <Text>Three shows this winter, in Bristol, Chicago and Norrköping.</Text>;

test.each([
  ["default", "light", 1000],
  ["default", "dark", 390],
  ["bevy", "light", 390],
  ["bevy", "dark", 1000],
])("%s theme, %s, %ipx", async (theme, scheme, width) => {
  await page.viewport(width, 1200);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
      <PageSection title="Shows">{words}</PageSection>
      <PageSection title="New stories" layout="above">
        <div style={{ paddingInline: "var(--np-layout-margin)" }}>{words}</div>
      </PageSection>
      <PageSection title="The Sunday letter" data-np-block={theme === "bevy" ? "gin" : "yellow"}>
        {words}
      </PageSection>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`page-section-${theme}-${scheme}`);
});
