import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Checkbox } from "../checkbox/index.ts";
import { Field, FieldGroup } from "../field/index.ts";
import { Heading } from "../heading/index.ts";
import { Radio, RadioGroup } from "../radio-group/index.ts";
import { Text } from "../text/index.ts";
import { TextInput } from "../text-input/index.ts";
import { Questionnaire } from "./index.ts";

const box = { display: "grid", gap: 48, padding: 16 } as const;

function States() {
  return (
    <>
      <Questionnaire>
        <RadioGroup
          label="Which room did you like best?"
          hint="Think of the pictures, not the café."
          name="room"
          required
        >
          <Radio value="paper">The paper room</Radio>
          <Radio value="quilts">The quilts</Radio>
        </RadioGroup>
        <p>Another question</p>
        <p>The last question</p>
      </Questionnaire>
      <Questionnaire>
        <FieldGroup label="Where can we write to you?">
          <Field label="Your email" error="Write an email, such as ines@example.com." required>
            <TextInput defaultValue="ines" />
          </Field>
          <Checkbox>You may print my answers</Checkbox>
        </FieldGroup>
      </Questionnaire>
      <Questionnaire
        result={
          <>
            <Heading>Thank you</Heading>
            <Text>We read every answer on Mondays.</Text>
          </>
        }
      />
    </>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 2000);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={box}>
        <States />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <States />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`questionnaire-${theme}-${scheme}`);
});
