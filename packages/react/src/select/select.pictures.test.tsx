import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Field } from "../field/index.ts";
import Groups from "./examples/groups.tsx";
import { Select } from "./index.ts";

const box = { display: "grid", gap: 16, padding: 16 } as const;

const options = ["Books", "Photography"].map((name) => <option key={name}>{name}</option>);

function Selects() {
  return (
    <>
      <Field label="Section" hint="Where readers will find it." required>
        <Select>{options}</Select>
      </Field>
      <Field label="Section" error="Choose a section.">
        <Select>{options}</Select>
      </Field>
      <Select disabled aria-label="Disabled">
        {options}
      </Select>
      <Select variant="text" aria-label="Order">
        <option>Newest first</option>
        <option>Oldest</option>
      </Select>
      <Select variant="text" disabled aria-label="Order, disabled">
        <option>Newest first</option>
      </Select>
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
        <Selects />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Selects />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`select-${theme}-${scheme}`);
});

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("open, %s theme, %s", async (theme, scheme) => {
  await render(
    <div
      data-testid="picture"
      data-np-theme={theme}
      data-np-scheme={scheme}
      style={{ width: 360, height: 400, padding: 16 }}
    >
      <Groups />
    </div>,
  );
  await document.fonts.ready;
  await userEvent.click(page.getByRole("combobox"));
  await expect.element(page.getByRole("option", { name: "Petit Palais" })).toBeVisible();
  await userEvent.keyboard("{ArrowDown}");
  await expect(page.getByTestId("picture")).toMatchScreenshot(`select-open-${theme}-${scheme}`);
});
