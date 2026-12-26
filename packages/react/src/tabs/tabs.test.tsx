import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import OnlyTheChosenPanel from "./examples/only-the-chosen-panel.tsx";
import YourOwnState from "./examples/your-own-state.tsx";
import { Tab, TabList, TabPanel, Tabs, type TabsProps } from "./index.ts";

const tab = (name: string) => page.getByRole("tab", { name, exact: true });
const byId = (id: string) => document.getElementById(id)!;
const pressShiftTab = () =>
  server.browser === "webkit" && server.platform === "darwin"
    ? userEvent.keyboard("{Alt>}{Shift>}{Tab}{/Shift}{/Alt}")
    : userEvent.tab({ shift: true });

const artist = (props: Partial<TabsProps> = {}) => (
  <Tabs defaultValue="works" {...props}>
    <TabList label="Ana Ferreira">
      <Tab value="works">Works</Tab>
      <Tab value="shows">Shows</Tab>
      <Tab value="talks" disabled>
        Talks
      </Tab>
      <Tab value="life">Life</Tab>
    </TabList>
    <TabPanel value="works" id="works">
      Forty prints.
    </TabPanel>
    <TabPanel value="shows" id="shows">
      <a href="#porto">Porto</a>
    </TabPanel>
    <TabPanel value="talks" id="talks">
      Soon.
    </TabPanel>
    <TabPanel value="life" id="life">
      <p id="born">Born in Porto.</p>
    </TabPanel>
  </Tabs>
);

const expectChosen = async (name: string, panel: string) => {
  await expect.element(tab(name)).toHaveAttribute("aria-selected", "true");
  expect(page.getByRole("tab", { selected: true }).elements()).toHaveLength(1);
  const open = [...document.querySelectorAll("[role=tabpanel]:not([hidden])")];
  expect(open.map(({ id }) => id)).toEqual([panel]);
};

function startFromServer(app: ReactNode) {
  const onError = vi.spyOn(console, "error").mockImplementation(() => {});
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  return {
    container,
    onError,
    hydrate: () => hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) }),
  };
}

afterEach(() => {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
});

describe("what a screen reader gets", () => {
  test("the row and the tabs have names, and each panel has the name of its tab", async () => {
    await render(artist());
    await expect.element(page.getByRole("tablist")).toHaveAccessibleName("Ana Ferreira");
    await expect.element(page.getByRole("tabpanel")).toHaveAccessibleName("Works");
    await expect.element(tab("Works")).toHaveAttribute("aria-controls", "works");
    await expect.element(tab("Shows")).toHaveAttribute("aria-selected", "false");
    expect(byId("works")).not.toHaveAttribute("aria-hidden");
    expect(byId("shows")).toHaveAttribute("aria-hidden", "true");
    await tab("Shows").click();
    await expect.element(page.getByRole("tabpanel")).toHaveAccessibleName("Shows");
    expect(byId("shows")).not.toHaveAttribute("aria-hidden");
    expect(byId("works")).toHaveAttribute("aria-hidden", "true");
  });

  test("your own ids stay tied, also with spaces in the values", async () => {
    await render(
      <Tabs defaultValue="solo shows">
        <TabList label="Shows">
          <Tab value="solo shows" id="my-tab">
            Alone
          </Tab>
          <Tab value="group shows">Together</Tab>
        </TabList>
        <TabPanel value="solo shows">Two.</TabPanel>
        <TabPanel value="group shows">Nine.</TabPanel>
      </Tabs>,
    );
    await expect.element(page.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "my-tab");
    await tab("Together").click();
    await expect.element(page.getByRole("tabpanel")).toHaveAccessibleName("Together");
    expect(tab("Together").element().getAttribute("aria-controls")).not.toContain(" ");
  });

  test("a tab never points at a panel that is not there", async () => {
    await render(<OnlyTheChosenPanel />);
    const check = () => {
      for (const element of page.getByRole("tab").elements()) {
        const id = element.getAttribute("aria-controls");
        expect(Boolean(id)).toBe(element.getAttribute("aria-selected") === "true");
        if (id) expect(byId(id)).toHaveAttribute("role", "tabpanel");
      }
    };
    await expect.element(tab("Now")).toHaveAttribute("aria-controls");
    check();
    await tab("Past").click();
    await expect.element(page.getByText("The Blue Room, in 2025.")).toBeVisible();
    check();
  });
});

describe("keyboard", () => {
  test("arrow keys show the next tab, go round, and skip one that is not available", async () => {
    await render(artist());
    await pressTab();
    await expect.element(tab("Works")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(tab("Shows")).toHaveFocus();
    await expectChosen("Shows", "shows");
    await userEvent.keyboard("{ArrowRight}");
    await expectChosen("Life", "life");
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(tab("Works")).toHaveFocus();
    await expectChosen("Works", "works");
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(tab("Life")).toHaveFocus();
    await expectChosen("Life", "life");
  });

  test("Home and End go to the first and the last", async () => {
    await render(artist({ defaultValue: "shows" }));
    await pressTab();
    await userEvent.keyboard("{End}");
    await expect.element(tab("Life")).toHaveFocus();
    await expectChosen("Life", "life");
    await userEvent.keyboard("{Home}");
    await expect.element(tab("Works")).toHaveFocus();
    await expectChosen("Works", "works");
  });

  test("the arrows swap from right to left", async () => {
    await render(<div dir="rtl">{artist()}</div>);
    await pressTab();
    await userEvent.keyboard("{ArrowLeft}");
    await expectChosen("Shows", "shows");
    await userEvent.keyboard("{ArrowRight}");
    await expectChosen("Works", "works");
  });

  test("Tab skips the other tabs and the closed panels, and Shift and Tab goes back", async () => {
    await render(
      <>
        {artist()}
        <button type="button">Next</button>
      </>,
    );
    await pressTab();
    await userEvent.keyboard("{ArrowRight}");
    await pressTab();
    await expect.element(page.getByRole("link")).toHaveFocus();
    await pressTab();
    await expect.element(page.getByRole("button")).toHaveFocus();
    await pressShiftTab();
    await pressShiftTab();
    await expect.element(tab("Shows")).toHaveFocus();
  });

  test("a panel without anything to focus takes the focus itself", async () => {
    await render(artist());
    await pressTab();
    await pressTab();
    await expect.element(page.getByRole("tabpanel")).toHaveFocus();
    expect(getComputedStyle(byId("works"))).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
    await tab("Shows").click();
    await expect.element(page.getByRole("tabpanel")).not.toHaveAttribute("tabindex");
    expect(byId("works")).not.toHaveAttribute("tabindex");
  });

  test("a panel gives up its focus stop when a button arrives, unless you set it yourself", async () => {
    const panel = (words: ReactNode, tabIndex?: number) => (
      <Tabs defaultValue="a">
        <TabPanel value="a" tabIndex={tabIndex}>
          {words}
        </TabPanel>
      </Tabs>
    );
    const { rerender } = await render(panel("Loading…"));
    await expect.element(page.getByRole("tabpanel")).toHaveAttribute("tabindex", "0");
    await rerender(panel(<button type="button">Buy</button>));
    await expect.element(page.getByRole("tabpanel")).not.toHaveAttribute("tabindex");
    await rerender(panel("Sold out", -1));
    await expect.element(page.getByRole("tabpanel")).toHaveAttribute("tabindex", "-1");
  });

  test.each(["Alt", "Control", "Meta", "Shift"])("leaves the arrows alone with %s", async (key) => {
    await render(artist());
    const event = new KeyboardEvent("keydown", {
      key: "ArrowRight",
      bubbles: true,
      cancelable: true,
      altKey: key === "Alt",
      ctrlKey: key === "Control",
      metaKey: key === "Meta",
      shiftKey: key === "Shift",
    });
    tab("Works").element().dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    await expectChosen("Works", "works");
  });

  test("works after a click, also in Safari, which does not focus a pressed button", async () => {
    await render(artist());
    (tab("Shows").element() as HTMLElement).click();
    await expect.element(tab("Shows")).toHaveFocus();
    await tab("Works").click();
    await tab("Shows").click();
    expect(tab("Shows").element().matches(":focus-visible")).toBe(false);
    await userEvent.keyboard("{ArrowLeft}");
    await expectChosen("Works", "works");
  });

  test.each([undefined, "talks", "nothing"])("can get in when the chosen tab is %s", async (defaultValue) => {
    await render(artist({ defaultValue }));
    await pressTab();
    await expect.element(tab("Works")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expectChosen("Shows", "shows");
  });
});

describe("your own code", () => {
  test("holds the choice, and hears about each new one once", async () => {
    const onValueChange = vi.fn();
    await render(artist({ onValueChange }));
    await tab("Shows").click();
    await tab("Shows").click();
    expect(onValueChange.mock.calls).toEqual([["shows"]]);
  });

  test("can change the tab from inside a panel", async () => {
    await render(<YourOwnState />);
    await page.getByRole("button", { name: "See the notes" }).click();
    await expect.element(tab("Notes")).toHaveAttribute("aria-selected", "true");
    await expect.element(page.getByText("Prussian blue was first made by accident.")).toBeVisible();
  });

  test("can refuse a choice", async () => {
    await render(artist({ value: "works", onValueChange: () => {} }));
    await tab("Shows").click();
    await expectChosen("Works", "works");
  });

  test("wins with preventDefault", async () => {
    await render(
      <Tabs defaultValue="a">
        <TabList label="Letters" onKeyDown={(event) => event.key === "End" && event.preventDefault()}>
          <Tab value="a">A</Tab>
          <Tab value="b" onClick={(event) => event.preventDefault()}>
            B
          </Tab>
          <Tab value="c">C</Tab>
        </TabList>
      </Tabs>,
    );
    await tab("B").click();
    await expect.element(tab("A")).toHaveAttribute("aria-selected", "true");
    await tab("A").click();
    await userEvent.keyboard("{End}");
    await expect.element(tab("A")).toHaveFocus();
  });
});

describe("closed panels", () => {
  const onlyFindable = () => expect(byId("life").getAttribute("hidden")).toBe("until-found");

  test("stay open to the browser's search, also after a new render", async () => {
    const { rerender } = await render(artist());
    onlyFindable();
    await rerender(artist({ className: "mine" }));
    onlyFindable();
    await tab("Life").click();
    expect(byId("life")).not.toHaveAttribute("hidden");
    await tab("Works").click();
    onlyFindable();
    expect(byId("talks").getAttribute("hidden")).toBe("");
  });

  test("take no space, whatever the site's CSS says", async () => {
    await render(
      <div data-testid="box" style={{ width: 300 }}>
        <Tabs defaultValue="a" style={{ display: "grid", gap: 40 }}>
          <TabPanel value="a">One line.</TabPanel>
          <TabPanel value="b" id="b" style={{ display: "grid", padding: 50, border: "9px solid" }}>
            Two.
          </TabPanel>
        </Tabs>
      </div>,
    );
    expect(byId("b").offsetHeight).toBe(0);
    expect(page.getByTestId("box").element().clientHeight).toBeLessThan(40);
  });

  test("open when the browser finds words in them, before it scrolls there", async () => {
    const onValueChange = vi.fn();
    await render(artist({ onValueChange }));
    byId("life").dispatchEvent(new Event("beforematch", { bubbles: true }));
    expect(byId("works")).toHaveAttribute("hidden");
    expect(onValueChange.mock.calls).toEqual([["life"]]);
    await expect.element(tab("Life")).toHaveAttribute("aria-selected", "true");
  });

  test.each(["life", "born"])("open for a link to #%s", async (id) => {
    await render(
      <>
        <a href={`#${id}`}>Go</a>
        {artist()}
      </>,
    );
    await page.getByRole("link", { name: "Go" }).click();
    await expectChosen("Life", "life");
    await tab("Works").click();
    await page.getByRole("link", { name: "Go" }).click();
    await expectChosen("Life", "life");
  });

  test("open all the way for a link into tabs inside tabs", async () => {
    await render(
      <>
        <a href="#deep">Go</a>
        <Tabs defaultValue="a">
          <TabList label="Outside">
            <Tab value="a">A</Tab>
            <Tab value="b">B</Tab>
          </TabList>
          <TabPanel value="a">First</TabPanel>
          <TabPanel value="b">
            <Tabs defaultValue="a">
              <TabList label="Inside">
                <Tab value="a">C</Tab>
                <Tab value="b">D</Tab>
              </TabList>
              <TabPanel value="a">Second</TabPanel>
              <TabPanel value="b">
                <p id="deep">Third</p>
              </TabPanel>
            </Tabs>
          </TabPanel>
        </Tabs>
      </>,
    );
    await page.getByRole("link").click();
    await expect.element(page.getByText("Third")).toBeVisible();
    await expect.element(tab("B")).toHaveAttribute("aria-selected", "true");
    await expect.element(tab("D")).toHaveAttribute("aria-selected", "true");
    await userEvent.click(tab("D"));
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(tab("C")).toHaveAttribute("aria-selected", "true");
    await expect.element(tab("B")).toHaveAttribute("aria-selected", "true");
  });
});

describe("before JavaScript", () => {
  test("every panel shows, without the row of tabs, when JavaScript is off", async () => {
    const css = [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText))
      .join("\n");
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-same-origin");
    frame.srcdoc = `<style>${css}</style>${renderToString(artist())}`;
    const loaded = new Promise((resolve) => frame.addEventListener("load", resolve));
    document.body.append(frame);
    await loaded;
    const inside = frame.contentDocument!;
    expect(frame.contentWindow!.matchMedia("(scripting: none)").matches).toBe(true);
    expect(inside.querySelector<HTMLElement>("[role=tablist]")!.offsetHeight).toBe(0);
    for (const panel of inside.querySelectorAll<HTMLElement>("[role=tabpanel]")) {
      expect(panel.offsetHeight).toBeGreaterThan(20);
      expect(panel).not.toHaveAttribute("aria-hidden");
    }
    frame.remove();
  });

  test("the server shows the chosen panel only, and React keeps it without a mismatch", async () => {
    const { container, onError, hydrate } = startFromServer(artist({ defaultValue: "life" }));
    const fromServer = byId("life");
    expect(fromServer).not.toHaveAttribute("hidden");
    expect(byId("works").getAttribute("hidden")).toBe("");
    expect(byId("works")).not.toHaveAttribute("aria-hidden");
    const root = hydrate();
    await expect.poll(() => byId("works").getAttribute("hidden")).toBe("until-found");
    expect(byId("life")).toBe(fromServer);
    await expectChosen("Life", "life");
    expect(onError).not.toHaveBeenCalled();
    root.unmount();
    container.remove();
    onError.mockRestore();
  });

  test("opens the panel that the address points into", async () => {
    const { container, onError, hydrate } = startFromServer(artist());
    location.hash = "#born";
    const root = hydrate();
    await expect.element(tab("Life")).toHaveAttribute("aria-selected", "true");
    expect(byId("life")).not.toHaveAttribute("hidden");
    expect(onError).not.toHaveBeenCalled();
    root.unmount();
    container.remove();
    onError.mockRestore();
  });
});

describe("look", () => {
  const style = (name: string) => getComputedStyle(tab(name).element());

  test("the line is the same for the chosen tab and the one under the mouse, and nothing shifts", async () => {
    await render(artist());
    const place = tab("Life").element().getBoundingClientRect().left;
    expect(style("Works")).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "3px" });
    expect(style("Shows").textDecorationLine).toBe("none");
    expect(style("Shows").fontWeight).toBe(style("Works").fontWeight);
    await tab("Shows").click();
    expect(tab("Life").element().getBoundingClientRect().left).toBe(place);
    const line = (name: string) => {
      const { textDecorationLine, textDecorationThickness, textUnderlineOffset } = style(name);
      return [textDecorationLine, textDecorationThickness, textUnderlineOffset];
    };
    await userEvent.hover(tab("Life"));
    const underTheMouse = line("Life");
    expect(underTheMouse).toEqual(line("Shows"));
    await tab("Life").click();
    expect(line("Life")).toEqual(underTheMouse);
  });

  test("words alone get the reading font and a readable width", async () => {
    await render(
      <Tabs defaultValue="a">
        <TabPanel value="a">
          {40} prints, <i>most</i> about water.
        </TabPanel>
        <Tabs defaultValue="b">
          <TabPanel value="b">{40} prints</TabPanel>
        </Tabs>
      </Tabs>,
    );
    const [mixed, words] = page.getByRole("tabpanel").elements();
    expect(getComputedStyle(mixed!).fontFamily).toContain("Source Serif 4");
    expect(getComputedStyle(words!.querySelector("p")!).maxWidth).toBe("640px");
  });

  test("many tabs wrap in rows of 44px, also with text twice as large", async () => {
    const names = ["Works", "Exhibitions", "Biography", "Press", "Donaudampfschifffahrtsgesellschaftskapitän", "A"];
    const app = (
      <div data-testid="phone" style={{ width: 288 }}>
        <Tabs defaultValue="Works">
          <TabList label="Ana Ferreira">
            {names.map((name) => (
              <Tab key={name} value={name}>
                {name}
              </Tab>
            ))}
          </TabList>
          <TabPanel value="Works">Forty prints.</TabPanel>
        </Tabs>
      </div>
    );
    await render(app);
    const fits = () => page.getByTestId("phone").element().scrollWidth <= 288;
    for (const element of page.getByRole("tab").elements()) {
      const { width, height } = element.getBoundingClientRect();
      expect(Math.min(width, height)).toBeGreaterThanOrEqual(44);
    }
    expect(fits()).toBe(true);
    document.documentElement.style.fontSize = "200%";
    try {
      expect(fits()).toBe(true);
    } finally {
      document.documentElement.style.fontSize = "";
    }
  });
});

test("a tab outside Tabs says what is wrong", async () => {
  const onError = vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => renderToString(<Tab value="a">A</Tab>)).toThrow("Tab only works inside Tabs");
  onError.mockRestore();
});
