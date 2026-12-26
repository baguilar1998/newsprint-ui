import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Tab, TabList, Tabs } from "./index.ts";

test("only the chosen tab has a line, and the others and focus stay clear in high contrast mode", async () => {
  await render(
    <Tabs defaultValue="works">
      <TabList label="Ana Ferreira">
        <Tab value="works">Works</Tab>
        <Tab value="shows">Shows</Tab>
        <Tab value="talks" disabled>
          Talks
        </Tab>
      </TabList>
    </Tabs>,
  );
  const style = (name: string) => getComputedStyle(page.getByRole("tab", { name }).element());
  expect(style("Works")).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "3px" });
  expect(style("Shows")).toMatchObject({ textDecorationLine: "none", borderBottomWidth: "0px" });
  expect(style("Talks").color).not.toBe(style("Shows").color);
  await userEvent.tab();
  expect(style("Works").outlineStyle).toBe("solid");
});
