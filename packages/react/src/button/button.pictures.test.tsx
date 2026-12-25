import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "./index.ts";

const box = { display: "flex", flexWrap: "wrap", gap: 16, width: 360, padding: 16 } as const;

function Buttons() {
  return (
    <>
      <Button variant="main">Subscribe</Button>
      <Button>Save</Button>
      <Button aria-pressed>Saved</Button>
      <Button disabled>Sold out</Button>
      <Button loading loadingText="Saving…">
        Save
      </Button>
      <Button>Read the whole interview with the printmakers</Button>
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
        <Buttons />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Buttons />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`button-${theme}-${scheme}`);
});

test("focus and the hover line", async () => {
  await render(
    <div data-testid="picture" style={box}>
      <Button>Focus</Button>
      <Button hover="line">Hover line</Button>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("button", { name: "Hover line" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("button-focus-and-hover-line");
});

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("text buttons, %s theme, %s", async (theme, scheme) => {
  const buttons = (
    <>
      <Button variant="text">Cancel</Button>
      <Button variant="text" aria-pressed>
        Prints
      </Button>
      <Button variant="text" disabled>
        Undo
      </Button>
      <Button variant="text" loading loadingText="Removing…">
        Remove
      </Button>
    </>
  );
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={box}>{buttons}</div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        {buttons}
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`button-text-${theme}-${scheme}`);
});

test("text button, focus and hover", async () => {
  await render(
    <div data-testid="picture" style={box}>
      <Button variant="text">Focus</Button>
      <Button variant="text">Hover</Button>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("button", { name: "Hover" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("button-text-focus-and-hover");
});
