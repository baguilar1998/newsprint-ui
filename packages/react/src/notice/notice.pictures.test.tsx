import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { TextLink } from "../text-link/index.ts";
import { Notice } from "./index.ts";

const box = { display: "grid", gap: 16, padding: 16 } as const;

function Notices() {
  return (
    <>
      <Notice>
        <strong>Correction:</strong> an earlier version gave the wrong year. See{" "}
        <TextLink href="#notes">the notes</TextLink>.
      </Notice>
      <Notice variant="success">Your story is saved.</Notice>
      <Notice variant="error">We could not send your letter. Try again in a moment.</Notice>
      <Notice size="small">Opens again on 16 January.</Notice>
      <Notice variant="success" size="small">
        Saved
      </Notice>
      <Notice variant="error" size="small">
        That did not work.
      </Notice>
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
        <Notices />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={box}>
        <Notices />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`notice-${theme}-${scheme}`);
});
