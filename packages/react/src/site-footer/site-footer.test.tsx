import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { SiteFooter } from "./index.ts";

const footer = () => page.getByRole("contentinfo");
const nav = (name = "Footer") => page.getByRole("navigation", { name });
const link = (name: string) => page.getByRole("link", { name, exact: true });
const boxOf = (locator: { element: () => Element }) => locator.element().getBoundingClientRect();
const styleOf = (locator: { element: () => Element }) => getComputedStyle(locator.element());

const links = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the list never changes
    <a key={index} href={`#${index + 1}`}>
      Page {index + 1}
    </a>
  ));

const columnsOf = (count: number) =>
  new Set(Array.from({ length: count }, (_, index) => Math.round(boxOf(link(`Page ${index + 1}`)).left))).size;

const sized = (width: number, children: ReactNode) => <div style={{ width }}>{children}</div>;

afterEach(async () => {
  document.documentElement.style.fontSize = "";
  await page.viewport(414, 896);
});

describe("parts", () => {
  test("the links are a named list of places inside the page's footer", async () => {
    await render(<SiteFooter name="Proof">{links(2)}</SiteFooter>);
    await expect.element(footer()).toBeVisible();
    await expect.element(nav().getByRole("link", { name: "Page 2" })).toBeVisible();
  });

  test("the name of the links can be replaced", async () => {
    await render(<SiteFooter label="Pied de page">{links(1)}</SiteFooter>);
    await expect.element(nav("Pied de page")).toBeVisible();
  });

  test("the name can be words or a link", async () => {
    const { rerender } = await render(<SiteFooter name="Proof" />);
    await expect.element(footer()).toHaveTextContent("Proof");
    await rerender(<SiteFooter name={<a href="#front">Proof</a>} />);
    await expect.element(link("Proof")).toBeVisible();
  });

  test.each<[string, ReactNode]>([
    ["nothing", undefined],
    ["null", null],
    ["false", false],
    ["no words", ""],
    ["an empty list", []],
  ])("%s leaves no empty part", async (_, empty) => {
    await render(
      <SiteFooter name={empty} note={empty} data-testid="footer">
        {empty}
      </SiteFooter>,
    );
    expect(page.getByTestId("footer").element().querySelectorAll(".np-grid > *")).toHaveLength(0);
  });
});

describe("keyboard", () => {
  test("Tab goes through the name, the links and the note in order", async () => {
    await render(
      <SiteFooter name={<a href="#front">Proof</a>} note={<a href="#map">Map</a>}>
        {links(2)}
      </SiteFooter>,
    );
    for (const name of ["Proof", "Page 1", "Page 2", "Map"]) {
      await pressTab();
      await expect.element(link(name)).toHaveFocus();
    }
  });

  test("focus has a 3px gap on a link, and none in the note", async () => {
    await render(<SiteFooter note={<a href="#map">Map</a>}>{links(1)}</SiteFooter>);
    await pressTab();
    expect(styleOf(link("Page 1"))).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "3px",
      outlineColor: "rgb(27, 79, 216)",
    });
    await pressTab();
    expect(styleOf(link("Map"))).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineOffset: "0px" });
  });

  test("focus on a block is ink", async () => {
    await render(<SiteFooter data-np-block="yellow">{links(1)}</SiteFooter>);
    await pressTab();
    expect(styleOf(link("Page 1")).outlineColor).toBe("rgb(23, 23, 23)");
  });
});

describe("links", () => {
  const line = { textDecorationLine: "underline", textDecorationThickness: "3px" };

  test("have a line under the mouse, and none at rest", async () => {
    await render(<SiteFooter>{links(1)}</SiteFooter>);
    expect(styleOf(link("Page 1")).textDecorationLine).toBe("none");
    await link("Page 1").hover();
    expect(styleOf(link("Page 1"))).toMatchObject(line);
  });

  test("the current page keeps its line and its colour under the mouse", async () => {
    await render(
      <SiteFooter>
        <a href="#about" aria-current="page">
          About
        </a>
        <a href="#terms" aria-current="false">
          Terms
        </a>
      </SiteFooter>,
    );
    const { color } = styleOf(link("About"));
    expect(styleOf(link("About"))).toMatchObject(line);
    expect(styleOf(link("Terms")).textDecorationLine).toBe("none");
    await link("About").hover();
    expect(styleOf(link("About"))).toMatchObject({ ...line, color });
  });

  test("are at least 44px, even with one letter", async () => {
    await render(
      <SiteFooter>
        <a href="#a">A</a>
      </SiteFooter>,
    );
    expect(boxOf(link("A")).width).toBeGreaterThanOrEqual(44);
    expect(boxOf(link("A")).height).toBeGreaterThanOrEqual(44);
  });

  test("a link in the note is always underlined, in the note's colour", async () => {
    await render(<SiteFooter note={<a href="#map">Map</a>} />);
    expect(styleOf(link("Map"))).toMatchObject({ textDecorationLine: "underline", color: "rgb(91, 91, 88)" });
  });

  test("keep their own look when they have a class of the library", async () => {
    await render(
      <SiteFooter>
        <a href="#shop" className="np-link">
          Shop
        </a>
      </SiteFooter>,
    );
    expect(styleOf(link("Shop"))).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "1px" });
  });
});

describe("layout", () => {
  const whole = (
    <SiteFooter name="Proof" note="Printed in Leeds.">
      {links(3)}
    </SiteFooter>
  );

  test("on a wide screen the links and the note start at column 5", async () => {
    await page.viewport(1440, 900);
    await render(sized(1440, whole));
    const column = 32 + 4 * ((1376 - 11 * 24) / 12 + 24);
    const left = boxOf(footer()).left;
    expect(boxOf(page.getByText("Proof")).left - left).toBe(32);
    expect(boxOf(nav()).left - left).toBeCloseTo(column, 0);
    expect(boxOf(page.getByText("Printed in Leeds.")).left - left).toBeCloseTo(column, 0);
    expect(boxOf(nav()).top).toBeCloseTo(boxOf(page.getByText("Proof")).top, 0);
  });

  test("a narrow column on a wide screen gets the phone layout", async () => {
    await page.viewport(1440, 900);
    await render(sized(400, whole));
    const name = boxOf(page.getByText("Proof"));
    expect(boxOf(nav()).left).toBe(name.left);
    expect(boxOf(nav()).top).toBeGreaterThanOrEqual(name.bottom);
    expect(boxOf(page.getByText("Printed in Leeds.")).top).toBeGreaterThan(boxOf(nav()).bottom);
  });

  test("a note without links stands beside the middle of the name", async () => {
    await page.viewport(1440, 900);
    await render(sized(1440, <SiteFooter name="Proof" note="Printed in Leeds." />));
    const middle = (text: string) => {
      const { top, height } = boxOf(page.getByText(text));
      return top + height / 2;
    };
    expect(middle("Printed in Leeds.")).toBeCloseTo(middle("Proof"), 0);
  });

  test.each([
    [1440, 4],
    [390, 2],
    [320, 2],
  ])("in %ipx, seven links stand in %i columns", async (width, columns) => {
    await page.viewport(width, 900);
    await render(sized(width, <SiteFooter>{links(7)}</SiteFooter>));
    expect(columnsOf(7)).toBe(columns);
  });

  test("six links stay in one row", async () => {
    await page.viewport(1440, 900);
    await render(sized(1440, <SiteFooter>{links(6)}</SiteFooter>));
    expect(boxOf(nav()).height).toBe(44);
    expect(boxOf(link("Page 2")).left - boxOf(link("Page 1")).right).toBeCloseTo(24, 0);
  });

  test("a list of links looks like links without a list", async () => {
    await page.viewport(1440, 900);
    const list = (count: number) => (
      <ul>
        {links(count).map((item) => (
          <li key={item.key}>{item}</li>
        ))}
      </ul>
    );
    const { rerender } = await render(sized(1440, <SiteFooter>{list(3)}</SiteFooter>));
    expect(boxOf(nav()).height).toBe(44);
    expect(boxOf(link("Page 1")).left).toBe(boxOf(nav()).left);
    await rerender(sized(1440, <SiteFooter>{list(7)}</SiteFooter>));
    expect(columnsOf(7)).toBe(4);
  });

  test("several lists stand beside each other", async () => {
    await page.viewport(1440, 900);
    const [one, two, three] = links(3);
    await render(
      sized(
        1440,
        <SiteFooter>
          <ul>
            <li>{one}</li>
            <li>{two}</li>
          </ul>
          <ul>
            <li>{three}</li>
          </ul>
        </SiteFooter>,
      ),
    );
    expect(boxOf(link("Page 2")).left).toBe(boxOf(link("Page 1")).left);
    expect(boxOf(link("Page 2")).top).toBeGreaterThanOrEqual(boxOf(link("Page 1")).bottom);
    expect(boxOf(link("Page 3")).top).toBe(boxOf(link("Page 1")).top);
    expect(boxOf(link("Page 3")).left).toBeGreaterThan(boxOf(link("Page 1")).right);
  });

  test("long words wrap in 288px, also with text twice as large", async () => {
    document.documentElement.style.fontSize = "200%";
    await render(
      sized(
        288,
        <SiteFooter name="Kunstdruckereiwerkstättenverein" note="Donaudampfschifffahrtsgesellschaftshaus">
          <a href="#privacy">Datenschutzgrundverordnungserklärung</a>
          {links(7)}
        </SiteFooter>,
      ),
    );
    expect(footer().element().scrollWidth).toBeLessThanOrEqual(288);
    for (const element of footer().element().querySelectorAll("*")) {
      expect(element.scrollWidth).toBeLessThanOrEqual(element.clientWidth || Number.POSITIVE_INFINITY);
    }
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(236, 235, 231)", "rgb(23, 23, 23)", "rgb(91, 91, 88)"],
    ["default", "dark", "rgb(34, 34, 33)", "rgb(242, 241, 238)", "rgb(171, 170, 165)"],
    ["bevy", "light", "rgb(228, 229, 231)", "rgb(26, 26, 28)", "rgb(92, 93, 98)"],
    ["bevy", "dark", "rgb(36, 37, 40)", "rgb(241, 241, 243)", "rgb(171, 173, 179)"],
  ])("%s theme, %s", async (theme, scheme, wall, ink, soft) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <SiteFooter note="Printed in Leeds.">{links(1)}</SiteFooter>
      </div>,
    );
    expect(styleOf(footer()).backgroundColor).toBe(wall);
    expect(styleOf(link("Page 1")).color).toBe(ink);
    expect(styleOf(page.getByText("Printed in Leeds.")).color).toBe(soft);
  });

  test("can be a block of colour itself, also in dark", async () => {
    await render(
      <div data-np-scheme="dark">
        <SiteFooter data-np-block="yellow" note="Printed in Leeds." />
      </div>,
    );
    expect(styleOf(footer()).backgroundColor).toBe("rgb(246, 213, 92)");
    expect(styleOf(page.getByText("Printed in Leeds.")).color).toBe("rgb(23, 23, 23)");
  });

  test("a site's own CSS wins for the links", async () => {
    await render(
      <>
        <style>{".mine nav a { color: rgb(1, 2, 3) }"}</style>
        <SiteFooter className="mine">{links(1)}</SiteFooter>
      </>,
    );
    expect(styleOf(link("Page 1")).color).toBe("rgb(1, 2, 3)");
  });
});

test("the whole footer is in the server's HTML, and starts without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <SiteFooter name={<a href="#front">Proof</a>} note="Printed in Leeds.">
      {links(7)}
    </SiteFooter>
  );
  container.innerHTML = renderToString(app);
  await expect.element(link("Page 7")).toBeVisible();
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  await userEvent.hover(link("Page 7"));
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});
