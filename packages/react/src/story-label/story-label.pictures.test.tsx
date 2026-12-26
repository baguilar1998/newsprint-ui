import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import { StoryLabel } from "./index.ts";

function Labels({ block }: { block: string }) {
  return (
    <div style={{ padding: 16 }}>
      <Text size="base">
        <StoryLabel block={block}>Printmaking</StoryLabel>, by Ines Calloway, <StoryLabel>Letters</StoryLabel>
      </Text>
      <Text size="small" tone="soft">
        <StoryLabel block={block}>
          <a href="#small">A small link</a>
        </StoryLabel>
        , by Tomas Adeyemi
      </Text>
      <StoryLabel block={block}>
        <TextLink variant="standalone" href="#alone">
          A link that stands alone and takes two lines
        </TextLink>
      </StoryLabel>
    </div>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  const block = theme === "bevy" ? "liqueur" : "pink";
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 360 }}>
      <Labels block={block} />
      <div data-np-block={block}>
        <Labels block={block} />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`story-label-${theme}-${scheme}`);
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 360, padding: 16 }}>
      {["Focus", "Hover"].map((name) => (
        <Text key={name} size="base">
          <StoryLabel block="blue">
            <a href="#printmaking">{name}</a>
          </StoryLabel>
          , by Ines Calloway
        </Text>
      ))}
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Hover" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("story-label-focus-and-hover");
});
