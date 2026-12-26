import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { ArtworkFacts, Fact } from "./index.ts";

function Facts() {
  return (
    <div style={{ padding: 16 }}>
      <ArtworkFacts>
        <Fact name="Date">1893</Fact>
        <Fact name="Medium">
          Lithograph on <a href="#paper">machine wove paper</a>, pasted on linen
        </Fact>
        <Fact name="Size">
          138 × 99 cm
          <br />
          54 × 39 in
        </Fact>
        <Fact name="Collection">
          <a href="#museum">The Metropolitan Museum of Art</a>
        </Fact>
        <Fact name="Credit">{null}</Fact>
      </ArtworkFacts>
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
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 390 }}>
      <Facts />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Facts />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`artwork-facts-${theme}-${scheme}`);
});

test("stacked, with long words", async () => {
  await render(
    <div data-testid="picture" style={{ width: 240 }}>
      <ArtworkFacts>
        <Fact name="Date">1893</Fact>
        <Fact name="Donaudampfschifffahrtsgesellschaft">Lent by the Rijksmuseum</Fact>
      </ArtworkFacts>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot("artwork-facts-stacked");
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 390, padding: 16 }}>
      <ArtworkFacts>
        <Fact name="Artists">
          <ul>
            <li>
              <a href="#one">Hokusai</a>
            </li>
            <li>
              <a href="#two">Hiroshige</a>
            </li>
          </ul>
        </Fact>
      </ArtworkFacts>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Hiroshige" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("artwork-facts-focus-and-hover");
});
