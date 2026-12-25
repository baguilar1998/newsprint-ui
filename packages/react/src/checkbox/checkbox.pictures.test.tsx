import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { FieldGroup } from "../field/index.ts";
import { TextLink } from "../text-link/index.ts";
import { Checkbox } from "./index.ts";

const box = { padding: 12 } as const;

function Choices() {
  return (
    <>
      <Checkbox hint="Without it, we print your letter as “a reader”.">Print my name</Checkbox>
      <Checkbox defaultChecked>Send me the Sunday letter</Checkbox>
      <Checkbox disabled defaultChecked>
        Not available, chosen
      </Checkbox>
      <Checkbox required error="Agree before you comment">
        I agree to the <TextLink href="#rules">house rules</TextLink>
      </Checkbox>
      <FieldGroup label="Topics" error="Choose at least one topic">
        <Checkbox>Painting</Checkbox>
        <Checkbox>Books</Checkbox>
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
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={box}>
        <Choices />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Choices />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`checkbox-${theme}-${scheme}`);
});
