import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Field } from "../field/index.ts";
import { TextInput } from "./index.ts";
import { setToday } from "./set-today.ts";

beforeEach(() => setToday(2026, 11, 26));
afterEach(() => void vi.unstubAllGlobals());

const box = { display: "grid", gap: 16, padding: 16 } as const;

function Inputs() {
  return (
    <>
      <TextInput aria-label="Filled in" defaultValue="Berlin blue" />
      <TextInput aria-label="Empty, with an example" placeholder="ines@example.com" />
      <TextInput aria-label="Fixed character" before="@" defaultValue="ines-calloway" />
      <TextInput aria-label="Mistake" defaultValue="ines@" aria-invalid />
      <TextInput aria-label="Fixed character and mistake" before="@" defaultValue="ines" aria-invalid />
      <TextInput aria-label="Read only" readOnly value="https://example.com/draft" />
      <TextInput aria-label="Disabled" disabled value="berlin-blue" />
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
        <Inputs />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Inputs />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`text-input-${theme}-${scheme}`);
});

const looks = [
  { theme: "default", scheme: "light", block: undefined },
  { theme: "default", scheme: "dark", block: undefined },
  { theme: "default", scheme: "light", block: "blue" },
  { theme: "bevy", scheme: "light", block: undefined },
  { theme: "bevy", scheme: "dark", block: undefined },
] as const;

/** The calendar is above the page, so these are pictures of the whole window. */
const openWindow = () => page.elementLocator(document.documentElement);

test.each(looks)("calendar, $theme theme, $scheme, block $block", async ({ theme, scheme, block }) => {
  await page.viewport(380, 520);
  await render(
    <div data-np-theme={theme} data-np-scheme={scheme}>
      <div data-np-block={block} style={{ boxSizing: "border-box", height: 520, padding: 16 }}>
        <Field label="Day of your visit">
          <TextInput type="date" defaultValue="2026-12-18" min="2026-12-04" max="2027-01-30" />
        </Field>
      </div>
    </div>,
  );
  await document.fonts.ready;
  await page.getByRole("button", { name: "Choose a date" }).click();
  await userEvent.keyboard("{ArrowUp}");
  await userEvent.hover(document.querySelectorAll(".np-calendar-day")[21]!);
  await expect(openWindow()).toMatchScreenshot(`calendar-${[theme, scheme, block].filter(Boolean).join("-")}`);
});

test("date fields, and a calendar on a narrow page from right to left", async () => {
  await page.viewport(320, 760);
  await render(
    <div dir="rtl" lang="ar-EG" style={{ ...box, boxSizing: "border-box", height: 760, alignContent: "start" }}>
      <TextInput type="date" aria-label="Open" defaultValue="2026-12-18" />
      <div style={{ height: 390 }} />
      <TextInput type="date" aria-label="Empty" />
      <TextInput type="date" aria-label="Mistake" aria-invalid defaultValue="2026-12-18" />
      <TextInput type="date" aria-label="Read only" readOnly value="2026-12-18" />
      <TextInput type="date" aria-label="Disabled" disabled value="2026-12-18" />
    </div>,
  );
  await document.fonts.ready;
  await page.getByRole("button", { name: "Choose a date" }).first().click();
  await userEvent.keyboard("{ArrowLeft}");
  await expect(openWindow()).toMatchScreenshot("calendar-narrow-right-to-left");
});
