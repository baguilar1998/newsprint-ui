import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { StoryGrid } from "../story-grid/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { Skeleton, SkeletonGroup } from "./index.ts";

const Stories = () => (
  <SkeletonGroup style={{ paddingBlock: 24 }}>
    <StoryGrid>
      {[900, 1500, 700].map((width) => (
        <StoryTeaser
          key={width}
          picture={<Skeleton width={width} height={1000} />}
          title={<Skeleton lines={2} />}
          details={<Skeleton />}
        />
      ))}
    </StoryGrid>
    <StoryGrid layout="list" style={{ margin: "48px var(--np-layout-margin) 0" }}>
      {["first", "second", "third"].map((row) => (
        <StoryTeaser key={row} variant="list" title={<Skeleton />} summary={<Skeleton lines={3} />} />
      ))}
    </StoryGrid>
  </SkeletonGroup>
);

test.each([
  ["default", "light", 1000],
  ["default", "dark", 390],
  ["bevy", "light", 390],
  ["bevy", "dark", 1000],
])("%s theme, %s, %ipx", async (theme, scheme, width) => {
  await page.viewport(width, 2000);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
      <Stories />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Stories />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect
    .poll(() => getComputedStyle(document.querySelector(".np-skeleton") as Element).visibility)
    .toBe("visible");
  await expect(page.getByTestId("picture")).toMatchScreenshot(`skeleton-${theme}-${scheme}`);
});
