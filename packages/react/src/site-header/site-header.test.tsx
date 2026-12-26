import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Button } from "../button/index.ts";
import { SkipLink } from "../skip-link/index.ts";
import { SiteHeader } from "./index.ts";

const link = (name: string) => page.getByRole("link", { name, exact: true });
const styleOf = (name: string) => getComputedStyle(link(name).element());
const boxOf = (element: Element) => element.getBoundingClientRect();
const linkBox = (name: string) => boxOf(link(name).element());
const navBox = () => boxOf(page.getByRole("navigation").element());
const buttonBox = (name: string) => boxOf(page.getByRole("button", { name }).element());

const front = <a href="#front">Proof</a>;
const links = (
  <>
    <a href="#stories">Stories</a>
    <a href="#works" aria-current="page">
      Works
    </a>
    <a href="#shows">Shows</a>
  </>
);

function At({ width, children }: { width: number; children: ReactNode }) {
  return <div style={{ width }}>{children}</div>;
}

const header = (width: number, props: Partial<Parameters<typeof SiteHeader>[0]> = {}) => (
  <At width={width}>
    <SiteHeader name={front} {...props}>
      {props.children ?? links}
    </SiteHeader>
  </At>
);

beforeEach(() => page.viewport(414, 896));

afterEach(() => {
  document.documentElement.style.fontSize = "";
});

describe("what a screen reader gets", () => {
  test("a banner with the site's name and a named list of links", async () => {
    await render(header(390, { label: "Hoofdmenu" }));
    await expect.element(page.getByRole("banner").getByRole("link", { name: "Proof" })).toBeVisible();
    await expect.element(page.getByRole("navigation", { name: "Hoofdmenu" })).toBeVisible();
    await expect.element(link("Works")).toHaveAttribute("aria-current", "page");
  });

  test("the links are called Main when nothing else is said", async () => {
    await render(header(390));
    await expect.element(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  });
});

describe("missing parts leave nothing behind", () => {
  test.each<[string, ReactNode]>([
    ["nothing", undefined],
    ["a condition that is false", [false, null]],
    ["empty words", ""],
  ])("%s", (_, nothing) => {
    const html = renderToStaticMarkup(
      <SiteHeader name={front} actions={nothing}>
        {nothing}
      </SiteHeader>,
    );
    expect(html).not.toMatch(/<nav|np-site-header-end|np-site-header-actions/);
  });

  test("buttons without links still stand at the end", async () => {
    await render(
      <At width={390}>
        <SiteHeader name={front} actions={<Button>Sign in</Button>} />
      </At>,
    );
    expect(page.getByRole("navigation").query()).toBeNull();
    expect(buttonBox("Sign in").right).toBeCloseTo(374, 0);
  });
});

describe("keyboard", () => {
  test("Tab goes through the skip link, the name, the links and the buttons", async () => {
    await render(
      <>
        <SkipLink />
        <SiteHeader name={front} actions={<Button>Sign in</Button>}>
          {links}
        </SiteHeader>
      </>,
    );
    for (const name of ["Skip to content", "Proof", "Stories", "Works", "Shows"]) {
      await pressTab();
      await expect.element(link(name)).toHaveFocus();
    }
    await pressTab();
    await expect.element(page.getByRole("button", { name: "Sign in" })).toHaveFocus();
  });

  test.each(["Proof", "Stories"])("focus on %s has a 3px outline with a 3px gap", async (name) => {
    await render(<SiteHeader name={front}>{links}</SiteHeader>);
    await pressTab();
    if (name === "Stories") await pressTab();
    await expect.element(link(name)).toHaveFocus();
    expect(styleOf(name)).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "3px",
      outlineColor: "rgb(27, 79, 216)",
    });
  });
});

describe("the current page", () => {
  test.each(["page", "true"] as const)("aria-current=%s shows a 3px line", async (current) => {
    await render(
      header(390, {
        children: (
          <a href="#works" aria-current={current}>
            Works
          </a>
        ),
      }),
    );
    expect(styleOf("Works")).toMatchObject({
      textDecorationLine: "underline",
      textDecorationThickness: "3px",
      textUnderlineOffset: "7px",
    });
  });

  test("aria-current=false shows none", async () => {
    await render(
      header(390, {
        children: (
          <a href="#works" aria-current={false}>
            Works
          </a>
        ),
      }),
    );
    expect(styleOf("Works").textDecorationLine).toBe("none");
  });

  test("keeps its line and colour with the mouse and the keyboard on it", async () => {
    await render(header(390));
    for (const _ of ["Proof", "Stories", "Works"]) await pressTab();
    await link("Works").hover();
    expect(styleOf("Works")).toMatchObject({
      textDecorationLine: "underline",
      textDecorationThickness: "3px",
      outlineStyle: "solid",
      color: "rgb(23, 23, 23)",
    });
  });

  test("the name of the site gets no line, also on the front page", async () => {
    await render(
      header(390, {
        name: (
          <a href="#front" aria-current="page">
            Proof
          </a>
        ),
      }),
    );
    expect(styleOf("Proof").textDecorationLine).toBe("none");
  });
});

test("hover underlines links and the name, and other words of the site stay as they are", async () => {
  await render(header(390, { actions: <a href="#sign-in">Sign in</a> }));
  for (const name of ["Stories", "Sign in", "Proof"]) {
    expect(styleOf(name).textDecorationLine).toBe("none");
    await link(name).hover();
    expect(styleOf(name)).toMatchObject({
      textDecorationLine: "underline",
      textDecorationThickness: name === "Proof" ? "2px" : "3px",
      color: "rgb(23, 23, 23)",
    });
  }
});

describe("places", () => {
  test("on a desktop, everything is in one row and the links start at column 5", async () => {
    await page.viewport(1440, 600);
    await render(
      <SiteHeader data-testid="header" name={front} actions={<Button>Sign in</Button>}>
        {links}
      </SiteHeader>,
    );
    const width = window.innerWidth;
    const column = (width - 64 - 11 * 24) / 12;
    expect(linkBox("Proof").left).toBeCloseTo(32, 0);
    expect(linkBox("Stories").left).toBeCloseTo(32 + 4 * (column + 24), 0);
    expect(buttonBox("Sign in").right).toBeCloseTo(width - 32, 0);
    expect(new Set([linkBox("Proof").top, linkBox("Stories").top, buttonBox("Sign in").top])).toEqual(new Set([16]));
    expect(boxOf(page.getByTestId("header").element()).height).toBeCloseTo(76, 0);
  });

  test("on a phone, the links are below the name and the buttons, over the whole width", async () => {
    await render(header(390, { actions: <Button>Sign in</Button> }));
    expect(linkBox("Proof").top).toBe(8);
    expect(buttonBox("Sign in").top).toBe(8);
    expect(buttonBox("Sign in").right).toBeCloseTo(374, 0);
    expect(linkBox("Stories")).toMatchObject({ left: 16, top: 52 });
    expect(linkBox("Shows").right).toBeCloseTo(374, 0);
  });

  test("goes by the space around it, not the screen", async () => {
    await page.viewport(1440, 600);
    await render(header(390));
    expect(linkBox("Stories").left).toBe(32);
    expect(linkBox("Stories").top).toBeGreaterThan(linkBox("Proof").top);
  });

  test("more links than fit go on in the next row, and start at the left", async () => {
    const names = ["Stories", "Works", "Shows", "Interviews", "Prints", "Photography", "Letters", "Shop"];
    await render(
      header(320, {
        children: names.map((name) => (
          <a key={name} href={`#${name}`}>
            {name}
          </a>
        )),
      }),
    );
    const rows = new Map<number, number>();
    for (const name of names) {
      await expect.element(link(name)).toBeVisible();
      const { left, right, top } = linkBox(name);
      expect(right).toBeLessThanOrEqual(304);
      rows.set(top, Math.min(left, rows.get(top) ?? left));
    }
    expect(rows.size).toBeGreaterThan(1);
    expect(new Set(rows.values())).toEqual(new Set([16]));
  });

  test.each([390, 1200])("links in a list look the same, %spx", async (width) => {
    await page.viewport(1280, 600);
    await render(header(width));
    const loose = ["Stories", "Works", "Shows"].map((name) => linkBox(name).toJSON());
    document.body.replaceChildren();
    await render(
      header(width, {
        children: (
          <ul>
            <li>
              <a href="#stories">Stories</a>
            </li>
            <li>
              <a href="#works">Works</a>
            </li>
            <li>
              <a href="#shows">Shows</a>
            </li>
          </ul>
        ),
      }),
    );
    const listed = ["Stories", "Works", "Shows"].map((name) => linkBox(name).toJSON());
    for (const [index, box] of listed.entries()) {
      expect(box.left).toBeCloseTo(loose[index].left, 0);
      expect(box.top).toBeCloseTo(loose[index].top, 0);
    }
  });

  test.each(["text", "quiet"] as const)("a %s button between the links lines up", async (variant) => {
    await render(
      header(700, {
        children: (
          <>
            <a href="#stories">Stories</a>
            <form>
              <Button variant={variant}>Sign out</Button>
            </form>
          </>
        ),
      }),
    );
    const words = (element: Element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect();
    };
    const button = page.getByRole("button", { name: "Sign out" }).element();
    expect(words(button).bottom).toBeCloseTo(words(link("Stories").element()).bottom, 0);
    expect(boxOf(button).top).toBeCloseTo(linkBox("Stories").top, 0);
  });
});

describe("size", () => {
  test("the name and every link are at least 44px high and wide", async () => {
    await render(
      <SiteHeader name={<a href="#front">P</a>} actions={<a href="#in">In</a>}>
        <a href="#a">A</a>
      </SiteHeader>,
    );
    for (const name of ["P", "In", "A"]) {
      const { width, height } = linkBox(name);
      expect(width).toBeGreaterThanOrEqual(44);
      expect(height).toBeGreaterThanOrEqual(44);
    }
  });

  test("a name that is not a link takes the same room", async () => {
    await render(header(390, { name: "Proof" }));
    expect(navBox().top).toBeCloseTo(52, 0);
  });

  test.each([320, 390, 900])("long words fit in %spx, also with text twice as large", async (width) => {
    await page.viewport(width, 896);
    for (const size of ["100%", "200%"]) {
      document.documentElement.style.fontSize = size;
      const { container, unmount } = await render(
        header(width, {
          name: <a href="#front">The Quarterly Review of Druckgrafikwissenschaft</a>,
          actions: (
            <>
              <Button variant="text">Search</Button>
              <Button>Sign in or subscribe</Button>
            </>
          ),
          children: (
            <>
              <a href="#ship">Donaudampfschifffahrtsgesellschaft</a>
              <a href="#shows">Special exhibitions and other events in the city</a>
            </>
          ),
        }),
      );
      const start = boxOf(container).left;
      for (const element of container.querySelectorAll("a, button")) {
        expect(boxOf(element).left).toBeGreaterThanOrEqual(start);
        expect(boxOf(element).right).toBeLessThanOrEqual(start + width);
        expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth);
      }
      await unmount();
    }
  });
});

describe("a logo", () => {
  test.each([
    ["an svg with no size", <svg key="logo" role="img" aria-label="Proof" viewBox="0 0 112 44" />, 112, 44],
    [
      "a small svg",
      <svg key="logo" role="img" aria-label="Proof" width="60" height="30" viewBox="0 0 60 30" />,
      60,
      30,
    ],
    [
      "a large picture",
      <img
        key="logo"
        alt="Proof"
        width={600}
        height={300}
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300'/%3E"
      />,
      88,
      44,
    ],
  ])("%s keeps its shape and is at most 44px high", async (_, logo, width, height) => {
    await render(header(390, { name: <a href="#front">{logo}</a> }));
    await expect.poll(() => boxOf(page.getByRole("img").element()).width).toBeCloseTo(width, 0);
    expect(boxOf(page.getByRole("img").element()).height).toBeCloseTo(height, 0);
    expect(linkBox("Proof").height).toBeCloseTo(44, 0);
    expect(navBox().top).toBeCloseTo(52, 0);
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(23, 23, 23)", "900"],
    ["default", "dark", "rgb(242, 241, 238)", "900"],
    ["bevy", "light", "rgb(26, 26, 28)", "800"],
    ["bevy", "dark", "rgb(241, 241, 243)", "800"],
  ])("%s theme, %s", async (theme, scheme, ink, weight) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <SiteHeader name={front}>{links}</SiteHeader>
      </div>,
    );
    expect(styleOf("Proof")).toMatchObject({ color: ink, fontWeight: weight });
    expect(styleOf("Stories")).toMatchObject({ color: ink, fontWeight: "600" });
  });

  test("can be dark on a light page", async () => {
    await render(
      <SiteHeader data-testid="header" data-np-scheme="dark" name={front} actions={<Button>Sign in</Button>}>
        {links}
      </SiteHeader>,
    );
    expect(getComputedStyle(page.getByTestId("header").element()).backgroundColor).toBe("rgb(18, 18, 18)");
    expect(styleOf("Proof").color).toBe("rgb(242, 241, 238)");
    expect(styleOf("Works").color).toBe("rgb(242, 241, 238)");
    await pressTab();
    expect(styleOf("Proof").outlineColor).toBe("rgb(156, 184, 255)");
  });

  test("can be a block of colour on a dark page", async () => {
    await render(
      <div data-np-scheme="dark">
        <SiteHeader data-testid="header" data-np-block="blue" name={front} actions={<Button>Sign in</Button>}>
          {links}
        </SiteHeader>
      </div>,
    );
    expect(getComputedStyle(page.getByTestId("header").element()).backgroundColor).toBe("rgb(169, 200, 247)");
    expect(styleOf("Proof").color).toBe("rgb(23, 23, 23)");
    expect(styleOf("Works").color).toBe("rgb(23, 23, 23)");
    expect(getComputedStyle(page.getByRole("button").element()).backgroundColor).toBe("rgb(255, 255, 255)");
    await pressTab();
    expect(styleOf("Proof").outlineColor).toBe("rgb(23, 23, 23)");
  });

  test("the name looks the same outside a header", async () => {
    await render(
      <div className="np-site-name">
        <a href="#front">Proof</a>
      </div>,
    );
    expect(styleOf("Proof")).toMatchObject({ fontWeight: "900", fontSize: "32px", textDecorationLine: "none" });
    expect(linkBox("Proof").height).toBeCloseTo(44, 0);
  });

  test("a site's own CSS wins", async () => {
    await render(
      <>
        <style>{".mine a { color: rgb(1, 2, 3) }"}</style>
        <SiteHeader className="mine" name={front}>
          {links}
        </SiteHeader>
      </>,
    );
    expect(styleOf("Stories").color).toBe("rgb(1, 2, 3)");
  });
});

test("from right to left, the name is on the right and the buttons on the left", async () => {
  await render(
    <div dir="rtl" style={{ width: 390 }}>
      <SiteHeader name={front} actions={<Button>Sign in</Button>}>
        {links}
      </SiteHeader>
    </div>,
  );
  expect(linkBox("Proof").left).toBeGreaterThan(buttonBox("Sign in").right);
  expect(linkBox("Stories").left).toBeGreaterThan(linkBox("Shows").right);
});

test("the server's HTML starts in the browser without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <SiteHeader name={front} actions={<Button>Sign in</Button>}>
      {links}
    </SiteHeader>
  );
  container.innerHTML = renderToString(app);
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await userEvent.click(link("Stories"));
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
});
