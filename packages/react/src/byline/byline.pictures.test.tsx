import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { Byline } from "./index.ts";

function Bylines() {
  return (
    <div style={{ display: "grid", gap: 32, padding: 24 }}>
      <Byline
        authors={[
          "Ines Calloway",
          "Marc Oyelaran",
          <a key="tomas" href="#tomas">
            Tomas Adeyemi
          </a>,
        ]}
        date="18 December 2026"
      >
        <p>6 minute read</p>
        <div>
          <Button>Save</Button>
          <Button>Share</Button>
        </div>
      </Byline>
      <Byline authors="Ines Calloway" />
    </div>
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
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 360 }}>
      <Bylines />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Bylines />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`byline-${theme}-${scheme}`);
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 360, padding: 16 }}>
      <Byline
        authors={[
          <a key="focus" href="#focus">
            Focus
          </a>,
          <a key="hover" href="#hover">
            Hover
          </a>,
        ]}
        date="18 December 2026"
      />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Hover" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("byline-focus-and-hover");
});
