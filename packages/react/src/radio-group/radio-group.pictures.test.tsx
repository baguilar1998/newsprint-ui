import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Radio, RadioGroup } from "./index.ts";

const box = { display: "grid", gap: 16, padding: 16 } as const;

function Choices() {
  return (
    <>
      <RadioGroup label="Your ticket" hint="You can change it at the door." defaultValue="full">
        <Radio value="full" hint="€14">
          Full price
        </Radio>
        <Radio value="student" hint="€7, with a student card">
          Student
        </Radio>
        <Radio value="friend" disabled>
          Friend of the museum
        </Radio>
      </RadioGroup>
      <RadioGroup label="Sign it with" error="Choose a name to print" required>
        <Radio value="full">My full name</Radio>
        <Radio value="initials">My initials</Radio>
      </RadioGroup>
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
  await expect(page.getByTestId("picture")).toMatchScreenshot(`radio-group-${theme}-${scheme}`);
});
