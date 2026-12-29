import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import AuthorExample from "./examples/author.tsx";
import BookExample from "./examples/book.tsx";
import EventExample from "./examples/event.tsx";
import RowExample from "./examples/row.tsx";
import SignUpExample from "./examples/sign-up.tsx";

const Cards = () => (
  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 24, padding: 24 }}>
    <RowExample />
    <EventExample />
    <BookExample />
    <AuthorExample />
    <SignUpExample />
  </div>
);

test.each([
  ["default", "light", 1000],
  ["default", "dark", 390],
  ["bevy", "light", 390],
  ["bevy", "dark", 1000],
])("%s theme, %s, %ipx", async (theme, scheme, width) => {
  await page.viewport(width, 5000);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
      <Cards />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Cards />
      </div>
    </div>,
  );
  await userEvent.hover(document.documentElement, { position: { x: 1, y: 1 } });
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
  await expect(page.getByTestId("picture")).toMatchScreenshot(`card-${theme}-${scheme}`);
});
