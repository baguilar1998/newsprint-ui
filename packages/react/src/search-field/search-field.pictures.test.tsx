import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Field } from "../field/index.ts";
import InADialog from "./examples/in-a-dialog.tsx";
import { SearchField } from "./index.ts";

const box = { display: "grid", gap: 16, padding: 16 } as const;

function Boxes() {
  return (
    <>
      <SearchField aria-label="Empty" placeholder="A name or a place" />
      <SearchField aria-label="Filled in" defaultValue="Berlin blue" />
      <SearchField aria-label="Large" size="large" defaultValue="Berlin blue" />
      <SearchField aria-label="Mistake" aria-invalid />
      <SearchField aria-label="Read only" readOnly value="Berlin blue" />
      <SearchField aria-label="Disabled" disabled defaultValue="Berlin blue" />
    </>
  );
}

const themes = [
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
];

test.each(themes)("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={box}>
        <Boxes />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Boxes />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`search-field-${theme}-${scheme}`);
});

const openWindow = () => page.elementLocator(document.documentElement);

test.each(themes)("the open list, %s theme, %s", async (theme, scheme) => {
  await page.viewport(390, 400);
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme} style={{ height: 400, padding: 16, boxSizing: "border-box" }}>
      <Field label="Search the collection">
        <SearchField
          defaultValue="wave"
          suggestions={[
            { text: "Katsushika Hokusai", note: "Artist, 1760 to 1849", href: "#hokusai" },
            { text: "Under the Wave off Kanagawa", note: "Woodcut, about 1831", href: "#under-the-wave" },
            { text: "waves and water" },
          ]}
        />
      </Field>
    </div>,
  );
  await document.fonts.ready;
  await page.getByRole("combobox").click();
  await userEvent.keyboard("{ArrowDown}{ArrowDown}");
  await userEvent.hover(page.getByRole("option", { name: "waves and water" }));
  await expect(openWindow()).toMatchScreenshot(`search-field-open-${theme}-${scheme}`);
});

test("in a dialog on a phone, from right to left", async () => {
  await page.viewport(390, 640);
  await render(
    <div dir="rtl">
      <InADialog />
    </div>,
  );
  await page.getByRole("button", { name: "Search" }).click();
  await userEvent.keyboard("wave");
  await document.fonts.ready;
  await expect(openWindow()).toMatchScreenshot("search-field-in-a-dialog");
});
