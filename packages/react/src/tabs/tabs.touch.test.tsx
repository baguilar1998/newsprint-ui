import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Tab, TabList, Tabs } from "./index.ts";

test("a tap chooses, and leaves no hover line behind", async () => {
  await render(
    <Tabs defaultValue="works">
      <TabList label="Ana Ferreira">
        <Tab value="works">Works</Tab>
        <Tab value="shows" onClick={(event) => event.preventDefault()}>
          Shows
        </Tab>
        <Tab value="life">Life</Tab>
      </TabList>
    </Tabs>,
  );
  expect(matchMedia("(hover: none)").matches).toBe(true);
  await page.getByRole("tab", { name: "Life" }).click();
  await expect.element(page.getByRole("tab", { name: "Life" })).toHaveAttribute("aria-selected", "true");
  const shows = page.getByRole("tab", { name: "Shows" });
  await shows.click();
  expect(getComputedStyle(shows.element()).textDecorationLine).toBe("none");
});
