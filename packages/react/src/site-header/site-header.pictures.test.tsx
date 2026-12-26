import type { ReactNode } from "react";
import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { IconButton } from "../icon-button/index.ts";
import { SearchIcon } from "../icons/index.ts";
import { SiteHeader } from "./index.ts";

const looks = [
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
] as const;

const actions = (
  <>
    <IconButton label="Search" variant="text">
      <SearchIcon />
    </IconButton>
    <Button>Sign in</Button>
  </>
);

function Header({ block, children }: { block?: string; children?: ReactNode }) {
  return (
    <SiteHeader data-np-block={block} name={<a href="#front">Proof</a>} actions={actions}>
      <a href="#stories" aria-current="page">
        Stories
      </a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
      {children}
    </SiteHeader>
  );
}

const more = ["Interviews", "Prints", "Photography", "Letters"].map((name) => (
  <a key={name} href={`#${name}`}>
    {name}
  </a>
));

test.each([...looks.map((look) => [...look, 390] as const), ...looks.map((look) => [...look, 1200] as const)])(
  "%s theme, %s, %spx",
  async (theme, scheme, width) => {
    await page.viewport(1280, 800);
    await render(
      <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width }}>
        <Header />
        <Header>{more}</Header>
        <Header block={theme === "bevy" ? "gin" : "blue"} />
      </div>,
    );
    await document.fonts.ready;
    await expect(page.getByTestId("picture")).toMatchScreenshot(`site-header-${theme}-${scheme}-${width}`);
  },
);

test("focus on the current page, and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 390 }}>
      <Header />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Works" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("site-header-focus-and-hover");
});

test("focus and hover on the name", async () => {
  await render(
    <div data-testid="picture" style={{ width: 390 }}>
      <Header />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByRole("link", { name: "Proof" }));
  await expect(page.getByTestId("picture")).toMatchScreenshot("site-header-name-focus-and-hover");
});
