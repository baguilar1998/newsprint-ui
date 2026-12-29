import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { Field } from "../field/index.ts";
import { TextInput } from "../text-input/index.ts";
import { Questionnaire } from "./index.ts";

test("how far the reader is stays visible in high contrast mode", async () => {
  await render(
    <Questionnaire>
      <Field label="Which city?">
        <TextInput />
      </Field>
      <Field label="Which street?">
        <TextInput />
      </Field>
    </Questionnaire>,
  );
  const line = getComputedStyle(document.querySelector(".np-questionnaire-line") as Element);
  expect(line.borderBottomWidth).toBe("3px");
  expect(line.borderBottomColor).not.toBe(getComputedStyle(document.documentElement).backgroundColor);
});
