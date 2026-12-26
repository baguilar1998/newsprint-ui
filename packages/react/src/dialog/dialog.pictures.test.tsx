import { beforeEach, expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { Field } from "../field/index.ts";
import { Text } from "../text/index.ts";
import { TextInput } from "../text-input/index.ts";
import LongContent from "./examples/long-content.tsx";
import { Dialog, DialogActions } from "./index.ts";

beforeEach(() => page.viewport(414, 640));

function Share() {
  return (
    <>
      <Text style={{ padding: 16 }}>
        A picture of the page behind, which stays where it is. The blue came from Berlin, and it changed the sea.
      </Text>
      <Dialog title="Share this story with a friend" open>
        <form>
          <Field label="Their email" error="Write an email, such as ines@example.com.">
            <TextInput defaultValue="ines" />
          </Field>
          <DialogActions>
            <Button variant="text">Cancel</Button>
            <Button>Copy the link</Button>
            <Button variant="main">Share</Button>
          </DialogActions>
        </form>
      </Dialog>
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
    <div data-np-theme={theme} data-np-scheme={scheme} style={{ position: "absolute", inset: 0 }}>
      <Share />
    </div>,
  );
  await document.fonts.ready;
  await expect(page.elementLocator(document.documentElement)).toMatchScreenshot(`dialog-${theme}-${scheme}`);
});

test("on a wide screen, with focus and hover on its close button", async () => {
  await page.viewport(900, 640);
  await render(<Share />);
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("button", { name: "Close" }));
  await expect(page.elementLocator(document.documentElement)).toMatchScreenshot("dialog-wide-focus-and-hover");
});

test("long content, scrolled", async () => {
  await render(<LongContent />);
  await page.getByRole("button", { name: "Read the rules" }).click();
  await document.fonts.ready;
  document.querySelector("dialog")!.scrollTop = 130;
  await userEvent.unhover(document.body);
  await expect(page.elementLocator(document.documentElement)).toMatchScreenshot("dialog-long-content");
});
