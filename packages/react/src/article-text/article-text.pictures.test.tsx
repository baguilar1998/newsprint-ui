import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { ArticleText } from "./index.ts";

const words = (
  <>
    <p>
      The pigment is <a href="#blue">Prussian blue</a>, <strong>stronger</strong> than indigo, <mark>and cheaper</mark>.
    </p>
    <h2>A colour that kept its strength</h2>
    <p>
      Printers used it<sup>1</sup> for:
    </p>
    <ul>
      <li>rivers</li>
      <li>
        skies
        <ol>
          <li>in rain</li>
          <li>in the evening</li>
        </ol>
      </li>
    </ul>
    <blockquote>
      <p>It never turned grey.</p>
      <footer>Marc Oyelaran</footer>
    </blockquote>
    <hr />
    <h3>Three blues</h3>
    <table>
      <tbody>
        <tr>
          <th scope="row">Indigo</th>
          <td>Leaves</td>
        </tr>
        <tr>
          <th scope="row">Prussian blue</th>
          <td>Iron</td>
        </tr>
      </tbody>
    </table>
    <figure>
      <svg viewBox="0 0 40 10" data-np-block="orange" aria-hidden="true">
        <path d="M0 10L20 0l20 10z" />
      </svg>
      <figcaption>A hill, 2026</figcaption>
    </figure>
  </>
);

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 2400);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <ArticleText aside="18 December 2026">{words}</ArticleText>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <ArticleText>{words}</ArticleText>
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`article-text-${theme}-${scheme}`);
});

test("on a wide page", async () => {
  await page.viewport(1300, 1400);
  await render(
    <div data-testid="picture" style={{ width: 1280 }}>
      <ArticleText aside="18 December 2026">{words}</ArticleText>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot("article-text-wide");
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 392 }}>
      <ArticleText>
        <p>
          The pigment is <a href="#blue">Prussian blue</a>, first made in <a href="#berlin">Berlin</a>.
        </p>
      </ArticleText>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Berlin" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("article-text-focus-and-hover");
});
