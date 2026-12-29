import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Poll } from "./index.ts";

const options = [
  { value: "yes", label: "Yes, every Thursday", votes: 812 },
  { value: "summer", label: "Only when there is a show that many people want to see", votes: 301 },
  { value: "no", label: "No", votes: 0 },
];

const Polls = () => (
  <div style={{ display: "grid", gap: 48, padding: 16 }}>
    <Poll question="Should the museum open late?" hint="Closes on Friday." options={options} />
    <Poll question="Should the museum open late?" options={options} voted="summer" />
    <Poll question="Open late?" options={options} closed />
  </div>
);

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(420, 2400);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <Polls />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Polls />
      </div>
    </div>,
  );
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 } });
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`poll-${theme}-${scheme}`);
});
