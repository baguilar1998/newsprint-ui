import { useRef, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Button } from "../button/index.ts";
import { DialogActions } from "../dialog/index.ts";
import Filters from "./examples/filters.tsx";
import MenuExample from "./examples/menu.tsx";
import { Drawer, type DrawerProps } from "./index.ts";

const button = (name: string) => page.getByRole("button", { name, exact: true });
const link = (name: string) => page.getByRole("link", { name, exact: true });
const drawer = (name = "Menu") => page.getByRole("dialog", { name });
const element = () => document.querySelector("dialog")!;
const rectOf = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const settle = () => Promise.all(document.getAnimations().map(({ finished }) => finished));
const html = document.documentElement;

afterEach(async () => {
  html.style.fontSize = "";
  html.dir = "";
  history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);
  await page.viewport(414, 896);
});

function Controlled({ onClose, ...props }: Partial<DrawerProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Drawer
        title="Menu"
        {...props}
        open={open}
        onClose={(event) => {
          setOpen(false);
          onClose?.(event);
        }}
      />
    </>
  );
}

function WithRef(props: Partial<DrawerProps>) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>Open</Button>
      <Drawer title="Menu" {...props} ref={ref} />
    </>
  );
}

const ways = [
  ["your own state", Controlled],
  ["a ref", WithRef],
] as const;

describe.each(ways)("with %s", (_, Example) => {
  test.each([
    ["Escape", () => userEvent.keyboard("{Escape}")],
    ["the close button", () => button("Close").click()],
    ["a click outside", () => userEvent.click(html, { position: { x: 4, y: 300 }, force: true })],
  ])("it starts on its title, and %s closes it and goes back to the button", async (_, close) => {
    const onClose = vi.fn();
    await render(<Example onClose={onClose}>Stories</Example>);
    for (const times of [1, 2]) {
      await button("Open").click();
      await expect.element(drawer()).toBeVisible();
      expect(element().matches(":modal")).toBe(true);
      await expect.element(page.getByRole("heading", { level: 2, name: "Menu" })).toHaveFocus();
      await settle();
      await close();
      await expect.element(drawer()).not.toBeInTheDocument();
      await expect.element(button("Open")).toHaveFocus();
      await wait(30);
      expect(onClose).toHaveBeenCalledTimes(times);
    }
  });
});

function Page({ Example, ...props }: { Example: typeof Controlled } & Partial<DrawerProps>) {
  return (
    <>
      <Example {...props}>
        <nav>
          <ul>
            <li>
              <a href="#wave">Under the wave</a>
            </li>
          </ul>
        </nav>
      </Example>
      <a href="#before">Before</a>
      <div style={{ height: 2000 }} />
      <h2 id="wave">Under the wave</h2>
      <a href="#after">After</a>
      <div style={{ height: 2000 }} />
    </>
  );
}

describe("a link inside", () => {
  describe.each(ways)("to a place on this page, with %s", (_, Example) => {
    test.each(["mouse", "keyboard"])("closes it once, scrolls, and reading goes on there, by %s", async (how) => {
      const onClose = vi.fn();
      await render(<Page Example={Example} onClose={onClose} />);
      await button("Open").click();
      await settle();
      if (how === "mouse") await link("Under the wave").click();
      else {
        (link("Under the wave").element() as HTMLElement).focus();
        await userEvent.keyboard("{Enter}");
      }
      await expect.element(drawer()).not.toBeInTheDocument();
      await expect.poll(() => rectOf("#wave").top).toBeLessThan(100);
      await wait(50);
      expect(rectOf("#wave").top).toBeGreaterThan(-100);
      expect(onClose).toHaveBeenCalledTimes(1);
      await expect.element(button("Open")).not.toHaveFocus();
      await pressTab();
      await expect.element(link("After")).toHaveFocus();
    });
  });

  test("closes it when a router goes to the page", async () => {
    const go = vi.fn((event: React.MouseEvent) => event.preventDefault());
    await render(
      <Controlled>
        <a href="/works" onClick={go}>
          <b>Works</b>
        </a>
      </Controlled>,
    );
    await button("Open").click();
    await page.getByText("Works").click();
    expect(go).toHaveBeenCalledTimes(1);
    await expect.element(drawer()).not.toBeInTheDocument();
    await expect.element(button("Open")).toHaveFocus();
  });

  test.each<[string, React.ComponentProps<"a">, MouseEventInit]>([
    ["opens a new tab", { target: "_blank" }, {}],
    ["is a file to download", { download: "" }, {}],
    ["is pressed with Command", {}, { metaKey: true }],
    ["is pressed with Control", {}, { ctrlKey: true }],
    ["is pressed with Shift", {}, { shiftKey: true }],
    ["stops its click", { onClick: (event) => event.stopPropagation() }, {}],
  ])("leaves it open when it %s", async (_, props, keys) => {
    await render(
      <Drawer title="Menu" open>
        <a href="#works" {...props}>
          Works
        </a>
      </Drawer>,
    );
    const stay = (event: Event) => event.preventDefault();
    addEventListener("click", stay);
    link("Works")
      .element()
      .dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ...keys }));
    removeEventListener("click", stay);
    await wait(50);
    expect(element().open).toBe(true);
  });

  test("your own onClick still runs, and a click on something else leaves it open", async () => {
    const onClick = vi.fn();
    await render(
      <Drawer title="Menu" open onClick={onClick}>
        <p>Words</p>
        <Button>More</Button>
      </Drawer>,
    );
    await page.getByText("Words").click();
    await button("More").click();
    expect(onClick).toHaveBeenCalledTimes(2);
    await expect.element(drawer()).toBeVisible();
  });
});

describe("its place", () => {
  test.each([
    ["ltr", "end", "right"],
    ["ltr", "start", "left"],
    ["rtl", "end", "left"],
    ["rtl", "start", "right"],
  ] as const)("in %s, the %s is on the %s, and it slides in from there", async (dir, side, edge) => {
    await page.viewport(1000, 700);
    html.dir = dir;
    await render(<Drawer title="Menu" side={side} open />);
    const [slide] = element()
      .getAnimations()
      .filter((animation) => (animation as CSSAnimation).animationName === "np-drawer-open");
    slide!.pause();
    slide!.currentTime = 0;
    expect(rectOf("dialog").left).toBeCloseTo(edge === "right" ? 1000 : -400, 0);
    slide!.finish();
    expect(rectOf("dialog")).toMatchObject({ width: 400, left: edge === "right" ? 600 : 0, top: 0, height: 700 });
    expect(document.getAnimations().map((animation) => (animation as CSSAnimation).animationName)).not.toContain(
      "np-dialog-open",
    );
  });

  test("a direction set around it counts too", async () => {
    await page.viewport(1000, 700);
    await render(
      <div dir="rtl">
        <Drawer title="Menu" open />
      </div>,
    );
    await settle();
    expect(rectOf("dialog").left).toBe(0);
  });

  test.each([
    [320, "", 276],
    [320, "200%", 272],
    [390, "", 346],
    [768, "", 400],
  ])("at %ipx with text at %s it is %ipx wide, so the page behind stays in sight", async (width, size, expected) => {
    html.style.fontSize = size;
    await page.viewport(width, 700);
    await render(<Drawer title="Menu" open />);
    await settle();
    expect(rectOf("dialog").width).toBeCloseTo(expected, 0);
    expect(rectOf("dialog").right).toBeCloseTo(width, 0);
  });

  test("one variable sets the width, and the one of a Dialog does not", async () => {
    await page.viewport(1000, 700);
    const own = { "--np-drawer-width": "30rem", "--np-dialog-width": "10rem" } as object;
    await render(<Drawer title="Menu" open style={own} />);
    await settle();
    expect(rectOf("dialog").width).toBe(480);
  });
});

describe("the buttons at the bottom", () => {
  const actions = (
    <DialogActions>
      <Button>Show the works</Button>
    </DialogActions>
  );

  test.each([
    ["in the drawer", actions],
    ["in a form", <form key="form">{actions}</form>],
  ])("stand at the bottom of the window with few words, %s", async (_, children) => {
    await render(
      <Drawer title="Filters" open>
        {children}
      </Drawer>,
    );
    await settle();
    expect(rectOf(".np-dialog-actions").bottom).toBeCloseTo(896, 0);
    expect(element().scrollHeight).toBe(element().clientHeight);
  });

  test("stay in sight with the title while a long list scrolls", async () => {
    await page.viewport(320, 568);
    await render(<Filters />);
    await button("Filters").click();
    await settle();
    for (const place of [0, 40, 9999]) {
      element().scrollTop = place;
      await wait(50);
      expect(rectOf(".np-dialog-top").top).toBeCloseTo(0, 0);
      expect(rectOf(".np-dialog-actions").bottom).toBeCloseTo(568, 0);
      for (const name of ["Close", "Show the works"]) {
        const { x, y, width, height } = button(name).element().getBoundingClientRect();
        expect(
          button(name)
            .element()
            .contains(document.elementFromPoint(x + width / 2, y + height / 2)),
        ).toBe(true);
      }
    }
    expect(element().scrollTop).toBeGreaterThan(40);
    expect(page.getByText("With a picture").element().getBoundingClientRect().bottom).toBeLessThanOrEqual(
      rectOf(".np-dialog-actions").top,
    );
  });
});

test("filters are sent, kept, and cleared", async () => {
  await render(<Filters />);
  await button("Filters").click();
  await page.getByLabelText("Woodcut").click();
  await page.getByLabelText("After 1900").click();
  await button("Show the works").click();
  await expect.element(drawer("Filters")).not.toBeInTheDocument();
  await expect.element(button("Filters (2)")).toHaveFocus();
  await button("Filters (2)").click();
  await expect.element(page.getByLabelText("Woodcut")).toBeChecked();
  await button("Clear all").click();
  await expect.element(page.getByLabelText("Woodcut")).not.toBeChecked();
});

test("a menu has the name of its links, and Tab reaches each one and stays inside", async () => {
  await render(<MenuExample />);
  await button("Menu").click();
  await expect.element(page.getByRole("navigation", { name: "All sections" })).toBeVisible();
  const seen = new Set<string>();
  for (let step = 0; step < 10; step++) {
    await pressTab();
    const { activeElement } = document;
    if (activeElement && activeElement !== document.body) {
      expect(element().contains(activeElement)).toBe(true);
      seen.add(activeElement.textContent);
    }
  }
  expect([...seen].slice(0, 8)).toEqual([
    "Close",
    "Stories",
    "Works",
    "Shows",
    "Interviews",
    "Photography",
    "Newsletter",
    "About Proof",
  ]);
});

test("the page behind does not scroll, and stays where it was", async () => {
  await render(
    <>
      <div style={{ height: 600 }} />
      <Controlled />
      <div style={{ height: 3000 }} />
    </>,
  );
  scrollTo(0, 400);
  await button("Open").click();
  await settle();
  const before = scrollY;
  expect(before).toBeGreaterThan(0);
  await userEvent.wheel(html, { delta: { y: 600 } });
  await wait(200);
  expect(scrollY).toBe(before);
  await userEvent.keyboard("{Escape}");
  await expect.element(button("Open")).toHaveFocus();
  expect(scrollY).toBe(before);
});

test("long words wrap on a narrow phone with text twice as large", async () => {
  html.style.fontSize = "200%";
  await page.viewport(320, 568);
  await render(
    <Drawer title="Donaudampfschifffahrtsgesellschaft" open>
      <nav>
        <ul>
          <li>
            <a href="#law">Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz</a>
          </li>
        </ul>
      </nav>
      <DialogActions>
        <Button variant="main">Donaudampfschifffahrtskapitän</Button>
      </DialogActions>
    </Drawer>,
  );
  await settle();
  expect(element().scrollWidth).toBeLessThanOrEqual(element().clientWidth);
  expect(button("Close").element().getBoundingClientRect().right).toBeLessThanOrEqual(320);
});

describe("look", () => {
  const colours = () => {
    const { backgroundColor, color } = getComputedStyle(element());
    return [backgroundColor, color, getComputedStyle(link("Works").element()).color];
  };

  test.each([
    ["light", ["rgb(255, 255, 255)", "rgb(23, 23, 23)", "rgb(23, 23, 23)"]],
    ["dark", ["rgb(18, 18, 18)", "rgb(242, 241, 238)", "rgb(242, 241, 238)"]],
  ])("written on a block, it has the colours of a %s page", async (scheme, expected) => {
    await render(
      <div data-np-scheme={scheme}>
        <div data-np-block="pink">
          <Controlled>
            <nav>
              <a href="#works">Works</a>
            </nav>
          </Controlled>
        </div>
      </div>,
    );
    await button("Open").click();
    expect(colours()).toEqual(expected);
  });

  test("a block of its own wins", async () => {
    await render(
      <Drawer title="Menu" open data-np-block="yellow">
        <nav>
          <a href="#works">Works</a>
        </nav>
      </Drawer>,
    );
    expect(colours()).toEqual(["rgb(246, 213, 92)", "rgb(23, 23, 23)", "rgb(23, 23, 23)"]);
  });

  test("a link with a class of the library keeps its own look", async () => {
    await render(
      <Drawer title="Menu" open>
        <nav>
          <a className="np-button" href="#join">
            Join
          </a>
        </nav>
      </Drawer>,
    );
    expect(getComputedStyle(link("Join").element()).display).toBe("inline-flex");
  });
});

test("the server's HTML has every link, closed, and starts in the browser without a mismatch", async () => {
  const report = vi.spyOn(console, "error");
  const app = (
    <Drawer title="Menu" open>
      <a href="#works">Works</a>
    </Drawer>
  );
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  expect(element().open).toBe(false);
  expect(element().querySelector("a")).not.toBeNull();
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await expect.poll(() => element().open).toBe(true);
  await wait(50);
  expect(report).not.toHaveBeenCalled();
  report.mockRestore();
  root.unmount();
  container.remove();
});

// Safari can start from a click here, and only moves on by itself in a real window.
test.skipIf(server.browser === "webkit")("the keyboard scrolls it", async () => {
  await page.viewport(320, 568);
  await render(<Filters />);
  await button("Filters").click();
  await userEvent.keyboard("{PageDown}");
  await expect.poll(() => element().scrollTop).toBeGreaterThan(0);
});
