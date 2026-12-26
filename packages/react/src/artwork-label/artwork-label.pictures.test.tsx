import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { ArtworkLabel } from "./index.ts";

const drawing = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 9 6"><path fill="#a9c8f7" d="M0 0h9v6H0z"/><path fill="#171717" d="M0 4h9v2H0z"/><path fill="#f3a36d" d="M1 4a2 2 0 0 1 4 0z"/></svg>`;

const picture = (
  <img src={`data:image/svg+xml,${encodeURIComponent(drawing)}`} width={900} height={600} alt="A sun on the sea." />
);

const looks = [
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
] as const;

async function ready() {
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
}

test.each(looks)("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 1200);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 390 }}>
      <ArtworkLabel
        title="Low sun, Bristol"
        artist={<a href="#ines">Ines Calloway</a>}
        artistDetails="British, born 1988"
        picture={picture}
        actions={<Button variant="main">Save</Button>}
      >
        <p>Cut from four sheets of paper.</p>
        <p>The sun came last.</p>
      </ArtworkLabel>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={{ padding: 16 }}>
        <ArtworkLabel title="Apples" artist="Paul Cézanne" />
      </div>
    </div>,
  );
  await ready();
  await expect(page.getByTestId("picture")).toMatchScreenshot(`artwork-label-${theme}-${scheme}`);
});

test("on a wide page, with the picture in focus and the artist under the mouse", async () => {
  await page.viewport(1300, 1200);
  await render(
    <div data-testid="picture" style={{ width: 1280 }}>
      <ArtworkLabel
        title="Low sun, Bristol"
        artist={<a href="#ines">Ines Calloway</a>}
        artistDetails="British, born 1988"
        picture={<a href="#larger">{picture}</a>}
      />
      <ArtworkLabel title="Apples" artist="Paul Cézanne" artistDetails="French, 1839–1906" />
    </div>,
  );
  await ready();
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Ines Calloway" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("artwork-label-wide");
});
