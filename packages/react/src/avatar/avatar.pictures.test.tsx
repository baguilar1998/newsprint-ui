import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import "../../test/fonts.css";
import { Byline } from "../byline/index.ts";
import { ines, marc, tomas } from "./examples/people.ts";
import { Avatar } from "./index.ts";

const row = { display: "flex", alignItems: "center", gap: 12 };
const sizes = ["small", "medium", "large"] as const;
const authors = [
  { name: "Ines Calloway", picture: <img {...ines} alt="" /> },
  { name: "Marc Oyelaran", picture: <img {...marc} alt="" /> },
  { name: "Tomas Adeyemi", picture: <img {...tomas} alt="" /> },
];

const Avatars = () => (
  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 32, padding: 24 }}>
    <div style={row}>
      {sizes.map((size, index) => (
        <Avatar key={size} size={size} {...authors[index]!} />
      ))}
    </div>
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size} name="Will Marsh" />
      ))}
    </div>
    <Byline
      avatars={authors.map((author) => <Avatar key={author.name} {...author} />)}
      authors={authors.map(({ name }) => name)}
      date="18 December 2026"
    />
    <Byline avatars={<Avatar name="Ruth Abara" />} authors={<a href="#ruth">Ruth Abara</a>} date="18 December 2026" />
    <Byline avatars={<Avatar name="Ruth Abara" />} authors="Ruth Abara" />
  </div>
);

test.each([
  ["default", "light", 414],
  ["default", "dark", 280],
  ["bevy", "light", 280],
  ["bevy", "dark", 414],
])("%s theme, %s, %ipx", async (theme, scheme, width) => {
  await page.viewport(414, 1400);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
      <Avatars />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Avatars />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await Promise.all([...document.images].map((image) => image.decode()));
  await expect(page.getByTestId("picture")).toMatchScreenshot(`avatar-${theme}-${scheme}`);
});
