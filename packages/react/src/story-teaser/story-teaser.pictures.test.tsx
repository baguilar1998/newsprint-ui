import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { jug, loom, tide } from "./examples/art.ts";
import { StoryTeaser } from "./index.ts";

const small = { display: "grid", gap: 24, padding: 16 } as const;

const picturesLoad = () => expect.poll(() => [...document.images].every((image) => image.naturalWidth > 0)).toBe(true);

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 2000);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <StoryTeaser
        variant="lead"
        title={<a href="#tide">High tide</a>}
        picture={<img {...tide} alt="" />}
        summary="How four printers cut the sea into wood."
        details="Printmaking, by Ines Calloway"
      />
      <div style={small}>
        <StoryTeaser
          title={<a href="#loom">Slow looms</a>}
          picture={<img {...loom} alt="" />}
          details="Textiles, by Tomas Adeyemi"
          style={{ width: 170 }}
        />
        <StoryTeaser
          variant="list"
          title={<a href="#jug">A jug and one lime</a>}
          picture={<img {...jug} alt="" />}
          summary="It took a year."
          details="Painting, by Ruth Abara"
        />
      </div>
      <StoryTeaser
        variant="opinion"
        title={<a href="#small">Paint it small</a>}
        picture={<img {...jug} alt="" />}
        summary="Two hands are enough."
        details="Opinion, by Ruth Abara"
      />
    </div>,
  );
  await document.fonts.ready;
  await picturesLoad();
  await expect(page.getByTestId("picture")).toMatchScreenshot(`story-teaser-${theme}-${scheme}`);
});

test("lead and opinion on a wide screen, with focus and hover", async () => {
  await page.viewport(1200, 1300);
  await render(
    <div data-testid="picture" style={{ width: 1160 }}>
      <StoryTeaser
        variant="lead"
        block="teal"
        title={<a href="#tide">High tide</a>}
        picture={<img {...tide} alt="" />}
        summary="How four printers cut the sea into wood."
        details="Printmaking, by Ines Calloway"
      />
      <StoryTeaser
        variant="opinion"
        block="yellow"
        title={<a href="#small">Paint it small</a>}
        picture={<img {...jug} alt="" />}
        summary="Two hands are enough."
        details="Opinion, by Ruth Abara"
      />
    </div>,
  );
  await document.fonts.ready;
  await picturesLoad();
  await pressTab();
  await page.getByRole("link", { name: "Paint it small" }).hover();
  await expect(page.getByTestId("picture")).toMatchScreenshot("story-teaser-wide");
});
