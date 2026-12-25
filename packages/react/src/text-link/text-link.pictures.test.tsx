import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Text } from "../text/index.ts";
import { TextLink } from "./index.ts";

function Links() {
  return (
    <div style={{ padding: 16 }}>
      <Text>
        The pigment is <TextLink href="#blue">Prussian blue</TextLink>, first made by accident in{" "}
        <TextLink href="#berlin" target="_blank">
          a workshop in Berlin
        </TextLink>
        .
      </Text>
      <TextLink variant="standalone" href="#all">
        See all stories
      </TextLink>
    </div>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 360 }}>
      <Links />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Links />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`text-link-${theme}-${scheme}`);
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 360, padding: 16 }}>
      <Text>
        A line of words above the link, so that its outline has <TextLink href="#focus">something to cover</TextLink>,
        and <TextLink href="#hover">one to hover</TextLink>.
      </Text>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "one to hover" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("text-link-focus-and-hover");
});
