import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { CloseIcon, ShareIcon } from "../icons/index.ts";
import { IconButton } from "./index.ts";

const box = { display: "flex", gap: 16, width: 280, padding: 16 } as const;

function Buttons({ variant }: { variant: "main" | "quiet" | "text" }) {
  return (
    <div style={box}>
      <IconButton label="Share" variant={variant}>
        <ShareIcon />
      </IconButton>
      <IconButton label="Selected" variant={variant} aria-pressed>
        <ShareIcon />
      </IconButton>
      <IconButton label="Disabled" variant={variant} disabled>
        <ShareIcon />
      </IconButton>
    </div>
  );
}

const everyVariant = (
  <>
    <Buttons variant="main" />
    <Buttons variant="quiet" />
    <Buttons variant="text" />
  </>
);

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 312 }}>
      {everyVariant}
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>{everyVariant}</div>
    </div>,
  );
  await expect(page.getByTestId("picture")).toMatchScreenshot(`icon-button-${theme}-${scheme}`);
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={box}>
      <IconButton label="Focus">
        <CloseIcon />
      </IconButton>
      <IconButton label="Hover">
        <CloseIcon />
      </IconButton>
    </div>,
  );
  await pressTab();
  await userEvent.hover(page.getByRole("button", { name: "Hover" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("icon-button-focus-and-hover");
});
