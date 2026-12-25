import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { TextInput } from "./index.ts";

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
