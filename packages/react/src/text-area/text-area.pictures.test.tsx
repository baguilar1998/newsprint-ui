import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Field } from "../field/index.ts";
import { TextArea } from "./index.ts";

const box = { display: "grid", gap: 16, padding: 16 } as const;

const words = "A colour maker in Berlin wanted red.";

function TextAreas() {
  return (
    <>
      <Field label="Letter" hint="Up to 200 words." required>
        <TextArea rows={3} defaultValue={words} />
      </Field>
      <TextArea rows={2} aria-label="Empty" placeholder="Dear editor," />
      <Field label="Summary" error="Write a summary.">
        <TextArea rows={2} />
      </Field>
      <TextArea rows={2} readOnly aria-label="Read only" value={words} />
      <TextArea rows={2} disabled aria-label="Disabled" value={words} />
    </>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 1200);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={box}>
        <TextAreas />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <TextAreas />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`text-area-${theme}-${scheme}`);
});
