import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { TextArea } from "../text-area/index.ts";
import { TextInput } from "../text-input/index.ts";
import { Field, FieldGroup } from "./index.ts";

const box = { display: "grid", gap: 16, padding: 16 } as const;

function Fields() {
  return (
    <>
      <Field label="Name" required>
        <TextInput />
      </Field>
      <Field label="Your letter" hint="Up to 200 words. We may shorten it." error="Write your letter." required>
        <TextArea rows={2} />
      </Field>
      <FieldGroup label="Links" hint="Up to two pages about your work." error="The second link does not work." required>
        <Field label="Link 1" hideLabel>
          <TextInput defaultValue="https://example.com" />
        </Field>
        <Field label="Link 2" hideLabel>
          <TextInput defaultValue="https//example" aria-invalid />
        </Field>
      </FieldGroup>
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
    <div data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div data-testid="page" style={{ ...box, background: "var(--np-color-page)" }}>
        <Fields />
      </div>
      <div data-testid="block" data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Fields />
      </div>
    </div>,
  );
  await document.fonts.ready;
  for (const place of ["page", "block"]) {
    await expect(page.getByTestId(place)).toMatchScreenshot(`field-${theme}-${scheme}-${place}`);
  }
});
