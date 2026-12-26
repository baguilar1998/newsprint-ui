import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Tab, TabList, TabPanel, Tabs } from "./index.ts";

function Artist() {
  return (
    <div style={{ padding: 16 }}>
      <Tabs defaultValue="works">
        <TabList label="Ana Ferreira">
          <Tab value="works">Works</Tab>
          <Tab value="shows">Exhibitions</Tab>
          <Tab value="talks" disabled>
            Talks
          </Tab>
          <Tab value="life">Biography</Tab>
          <Tab value="press">Press and publications</Tab>
        </TabList>
        <TabPanel value="works">Forty prints, most of them about water.</TabPanel>
        <TabPanel value="shows">Porto and Berlin.</TabPanel>
      </Tabs>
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
      <Artist />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Artist />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`tabs-${theme}-${scheme}`);
});

test("the mouse and the keyboard on the chosen tab, and the keyboard on a panel", async () => {
  await render(
    <div data-testid="picture" style={{ width: 360 }}>
      <Artist />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("tab", { name: "Works" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("tabs-chosen-focus-and-hover");
  await pressTab();
  await userEvent.hover(page.getByRole("tab", { name: "Exhibitions" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("tabs-panel-focus-and-hover");
});
