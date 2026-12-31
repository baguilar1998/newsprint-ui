import { type CSSProperties, type ReactNode, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cdp, page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { ArticleText } from "../article-text/index.ts";
import { Button } from "../button/index.ts";
import { Dialog } from "../dialog/index.ts";
import { Drawer } from "../drawer/index.ts";
import AccountExample from "./examples/account.tsx";
import ShareExample from "./examples/share.tsx";
import { Footnote, Popover, type PopoverProps } from "./index.ts";

const html = document.documentElement;
const button = (name: string) => page.getByRole("button", { name, exact: true });
const link = (name: string) => page.getByRole("link", { name, exact: true });
const panel = () => document.querySelector<HTMLElement>("[popover]")!;
const isOpen = (element = panel()) => element.matches(":popover-open");
const rectOf = (element: Element): DOMRect => element.getBoundingClientRect().toJSON();
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Real presses at a place in the window, such as a line of a mark. */
const pressAt = (x: number, y: number) =>
  userEvent.click(html, { position: { x, y: y - rectOf(html).top }, force: true });

function copyOf(element: Element) {
  const selection = getSelection()!;
  selection.selectAllChildren(element);
  const words = selection.toString().trim();
  selection.removeAllRanges();
  return words;
}

afterEach(async () => {
  html.style.fontSize = "";
  html.dir = "";
  history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);
  await page.viewport(414, 896);
});

const Share = (props: Partial<PopoverProps>) => (
  <>
    <Button popoverTarget="share">Share</Button>
    <Popover id="share" label="Ways to share" {...props}>
      {props.children ?? (
        <ul>
          <li>
            <a href="#email">Email</a>
          </li>
          <li>
            <a href="#print">Print</a>
          </li>
        </ul>
      )}
    </Popover>
    <p>
      <a href="#next">Next</a>
    </p>
  </>
);

const Note = () => (
  <p>
    Made in Berlin
    <Footnote number={1}>
      Bartoll, <a href="#source">the source</a>.
    </Footnote>
    , by accident. <a href="#next">Next</a>
  </p>
);

const Placed = ({
  at,
  children = "Pictures of the floating world. ".repeat(4),
}: {
  at: CSSProperties;
  children?: ReactNode;
}) => (
  <>
    <button type="button" popoverTarget="placed" style={{ position: "absolute", width: 60, height: 44, ...at }}>
      Open
    </button>
    <Popover id="placed" label="Placed">
      {children}
    </Popover>
  </>
);

const Long = () => (
  <p style={{ width: 280, margin: 16, font: "20px/1.55 Georgia" }}>
    Some of the oldest <Footnote word="pictures of the floating world">Prints of the city.</Footnote>, are here.
  </p>
);

const Inside = ({ in: Outer }: { in: typeof Dialog | typeof Drawer }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Outer title="Story" open={open} onClose={() => setOpen(false)}>
        <Share />
      </Outer>
    </>
  );
};

const kinds = [
  ["a popover", Share, "Share"],
  ["a footnote", Note, "Note 1"],
] as const;

describe.each(kinds)("%s", (_, Example, name) => {
  test("a press opens it, and a second press closes it", async () => {
    await render(<Example />);
    for (const open of [true, false, true, false]) {
      await button(name).click();
      expect(isOpen()).toBe(open);
    }
  });

  test.each(["mouse", "keyboard"])("Escape goes back to its button, by %s", async (how) => {
    await render(<Example />);
    if (how === "mouse") await button(name).click();
    else {
      (button(name).element() as HTMLElement).focus();
      await userEvent.keyboard("{Enter}");
    }
    expect(isOpen()).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(isOpen()).toBe(false);
    await expect.element(button(name)).toHaveFocus();
  });

  test("a press outside closes it", async () => {
    await render(<Example />);
    await button(name).click();
    await pressAt(200, 800);
    expect(isOpen()).toBe(false);
  });

  test("Tab goes into it and then on, and it closes when focus leaves it", async () => {
    await render(<Example />);
    (button(name).element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
    for (const inside of panel().querySelectorAll("a")) {
      await pressTab();
      expect(document.activeElement).toBe(inside);
      expect(isOpen()).toBe(true);
    }
    await pressTab();
    await expect.element(link("Next")).toHaveFocus();
    expect(isOpen()).toBe(false);
  });

  test("it opens before JavaScript starts, and stays open as the page starts", async () => {
    const report = vi.spyOn(console, "error");
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(<Example />);
    expect(document.activeElement).toBe(document.body);
    await button(name).click();
    expect(isOpen()).toBe(true);
    if (name === "Note 1") expect(document.activeElement).toBe(panel());
    const root = hydrateRoot(container, <Example />, { onRecoverableError: (error) => console.error(error) });
    await wait(50);
    expect(isOpen()).toBe(true);
    expect(report).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(isOpen()).toBe(false);
    report.mockRestore();
    root.unmount();
    container.remove();
  });
});

describe("a link inside", () => {
  test("to a place on this page closes it, and the next Tab goes on from there", async () => {
    await render(
      <>
        <Button popoverTarget="parts">Parts</Button>
        <Popover id="parts" label="Parts">
          <a href="#wave">The wave</a>
        </Popover>
        <a href="#before">Before</a>
        <div style={{ height: 2000 }} />
        <h2 id="wave">Under the wave</h2>
        <a href="#after">After</a>
        <div style={{ height: 2000 }} />
      </>,
    );
    await button("Parts").click();
    await link("The wave").click();
    expect(isOpen()).toBe(false);
    await expect.poll(() => rectOf(document.querySelector("#wave")!).top).toBeLessThan(100);
    await pressTab();
    await expect.element(link("After")).toHaveFocus();
  });

  test("closes it when a router goes to the page", async () => {
    const go = vi.fn((event: React.MouseEvent) => event.preventDefault());
    await render(
      <Share>
        <a href="/works" onClick={go}>
          Works
        </a>
      </Share>,
    );
    await button("Share").click();
    await link("Works").click();
    expect(go).toHaveBeenCalledTimes(1);
    expect(isOpen()).toBe(false);
  });

  test("leaves it open for a new tab, and so does a button", async () => {
    const onClick = vi.fn();
    await render(
      <Share onClick={onClick}>
        <a href="/works" target="_blank" onClick={(event) => event.preventDefault()} rel="noopener">
          Works
        </a>
        <Button>Copy</Button>
      </Share>,
    );
    await button("Share").click();
    await link("Works").click();
    await button("Copy").click();
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(isOpen()).toBe(true);
  });
});

test("a button inside can close it with the browser's own attributes", async () => {
  await render(
    <Share>
      <Button popoverTarget="share" popoverTargetAction="hide">
        Done
      </Button>
    </Share>,
  );
  await button("Share").click();
  (button("Done").element() as HTMLElement).focus();
  await userEvent.keyboard("{Enter}");
  expect(isOpen()).toBe(false);
  await expect.element(button("Share")).toHaveFocus();
});

test("your own handlers still run", async () => {
  const onBeforeToggle = vi.fn();
  const onBlur = vi.fn();
  await render(<Share onBeforeToggle={onBeforeToggle} onBlur={onBlur} />);
  (button("Share").element() as HTMLElement).focus();
  await userEvent.keyboard("{Enter}");
  await pressTab();
  await userEvent.keyboard("{Escape}");
  expect(onBeforeToggle).toHaveBeenCalledTimes(2);
  expect(onBlur).toHaveBeenCalledTimes(1);
});

describe("what a screen reader gets", () => {
  test("a named group, a button that says if it is open, and focus that stays on it", async () => {
    await render(<Share />);
    await button("Share").click();
    await expect.element(page.getByRole("group", { name: "Ways to share" })).toBeVisible();
    await expect.element(button("Share")).toHaveFocus();
    expect(panel()).not.toHaveAttribute("role", "menu");
  });

  test.each([
    [
      "a number",
      <Footnote number={3} label="Source" key="number">
        Bartoll, 2008.
      </Footnote>,
      "Source 3",
    ],
    [
      "a word",
      <Footnote word={<i>ukiyo-e</i>} key="word">
        Bartoll, 2008.
      </Footnote>,
      "ukiyo-e",
    ],
  ])("focus on a note that has a name and its own words, for %s", async (_, note, name) => {
    await render(<p>Words {note}</p>);
    await button(name).click();
    const element = page.getByRole("note", { name, exact: true });
    await expect.element(element).toHaveFocus();
    await expect.element(element).toHaveAccessibleDescription("Bartoll, 2008.");
  });

  test.skipIf(server.browser !== "chromium")("the mark is said once, and a closed note not at all", async () => {
    await render(
      <p>
        Prints called <Footnote word="ukiyo-e">Pictures of the floating world.</Footnote>, of the city.
      </p>,
    );
    const { frameTree } = await cdp().send("Page.getFrameTree");
    const { nodes } = await cdp().send("Accessibility.getFullAXTree", { frameId: frameTree.childFrames![0]!.frame.id });
    const parentOf = (node: (typeof nodes)[number]) => nodes.find(({ nodeId }) => nodeId === node.parentId);
    const inButton = (node: ReturnType<typeof parentOf>): boolean =>
      Boolean(node && (node.role?.value === "button" || inButton(parentOf(node))));
    const said = nodes
      .filter(({ ignored, role }) => !ignored && ["StaticText", "button", "note"].includes(role?.value))
      .filter((node) => !inButton(parentOf(node)))
      .map(({ role, name }) => `${role?.value}: ${name?.value}`);
    expect(said).toEqual(["StaticText: Prints called ", "button: ukiyo-e", "StaticText: , of the city."]);
  });
});

describe("its place", () => {
  const open = async (width: number, height: number, at: CSSProperties, children?: string) => {
    await page.viewport(width, height);
    await render(<Placed at={at}>{children}</Placed>);
    (button("Open").element() as HTMLElement).click();
    await wait(50);
    return rectOf(panel());
  };
  const long = "Pictures of the floating world. ".repeat(80);

  test("below the button, from its start", async () => {
    expect(await open(1000, 700, { left: 100, top: 100 })).toMatchObject({ left: 100, top: 152, width: 320 });
  });

  test("few words make it narrow, and it ends with a button at the end of the line", async () => {
    const { width, right, top } = await open(1000, 700, { left: 908, top: 100 }, "Short words");
    expect(width).toBeLessThan(200);
    expect(right).toBeCloseTo(968, 0);
    expect(top).toBeCloseTo(152, 0);
  });

  test("above the button when there is no room below", async () => {
    expect((await open(1000, 700, { left: 100, top: 640 })).bottom).toBeCloseTo(632, 0);
  });

  test.each([100, 540])("on a phone it stays 16px from both sides, with a button at %ipx", async (top) => {
    const { left, right, ...rect } = await open(320, 600, { left: 130, top });
    expect([left, right]).toEqual([16, 304]);
    if (top === 100) expect(rect.top).toBeCloseTo(152, 0);
    else expect(rect.bottom).toBeCloseTo(532, 0);
  });

  test.each([
    ["phone", 320, 600, { left: 130, top: 100 }, 152, 592],
    ["phone, above", 320, 600, { left: 130, top: 450 }, 8, 442],
    ["computer", 1000, 600, { left: 300, top: 100 }, 152, 592],
    ["low window", 600, 260, { left: 130, top: 100 }, 8, 252],
  ])("many words scroll in the room there is: %s", async (_, width, height, at, top, bottom) => {
    const rect = await open(width, height, at, long);
    expect(rect.top).toBeCloseTo(top, 0);
    expect(rect.bottom).toBeCloseTo(bottom, 0);
    expect(rect.left).toBeGreaterThanOrEqual(16);
    expect(rect.right).toBeLessThanOrEqual(width - 16);
    expect(panel().scrollHeight).toBeGreaterThan(panel().clientHeight);
  });

  test("from the right in a page that is read from right to left", async () => {
    html.dir = "rtl";
    expect((await open(1000, 700, { left: 800, top: 100 })).right).toBeCloseTo(860, 0);
  });

  test.each([320, 768, 1280])("with text twice as large at %ipx it stays in the window", async (width) => {
    html.style.fontSize = "200%";
    const { left, right, top, bottom } = await open(width, 600, { left: width / 2, top: 100 });
    expect(left).toBeGreaterThanOrEqual(16);
    expect(right).toBeLessThanOrEqual(width - 16);
    expect(top).toBeGreaterThanOrEqual(144);
    expect(bottom).toBeLessThanOrEqual(600);
    expect(panel().scrollWidth).toBeLessThanOrEqual(panel().clientWidth);
  });

  test("it is not moved by the space that ArticleText gives its parts", async () => {
    await render(
      <ArticleText>
        <Button popoverTarget="share">Share</Button>
        <Popover id="share" label="Ways to share">
          Words
        </Popover>
      </ArticleText>,
    );
    await button("Share").click();
    expect(rectOf(panel()).top - rectOf(button("Share").element()).bottom).toBeCloseTo(8, 0);
  });

  test.each(kinds)(
    "without anchor positioning, %s opens whole in the middle of the window",
    async (_, Example, name) => {
      const sheets = [...document.styleSheets];
      const removed: [CSSGroupingRule | CSSStyleSheet, number, string][] = [];
      const strip = (parent: CSSGroupingRule | CSSStyleSheet) => {
        for (let index = parent.cssRules.length - 1; index >= 0; index--) {
          const rule = parent.cssRules[index]!;
          if (rule instanceof CSSSupportsRule && rule.conditionText.includes("anchor(")) {
            removed.push([parent, index, rule.cssText]);
            parent.deleteRule(index);
          } else if (rule instanceof CSSGroupingRule) strip(rule);
        }
      };
      for (const sheet of sheets) strip(sheet);
      expect(removed.length).toBeGreaterThan(1);
      await page.viewport(320, 600);
      await render(<Example />);
      await button(name).click();
      const { left, right, top, bottom } = rectOf(panel());
      expect(left).toBeGreaterThanOrEqual(16);
      expect(left + right).toBeCloseTo(320, 0);
      expect(top + bottom).toBeCloseTo(600, 0);
      await userEvent.keyboard("{Escape}");
      expect(isOpen()).toBe(false);
      for (const [parent, index, text] of removed.reverse()) parent.insertRule(text, index);
    },
  );
});

describe("a mark in a sentence", () => {
  test("is allowed in a paragraph, and adds nothing to the height of its lines", async () => {
    const report = vi.spyOn(console, "error");
    await render(
      <ArticleText>
        <p>Made in Berlin.</p>
        <p>
          Made<Footnote number={1}>One.</Footnote> in <Footnote word="Berlin">A city.</Footnote>.
        </p>
      </ArticleText>,
    );
    const [plain, marked] = [...document.querySelectorAll("p")].map((paragraph) => rectOf(paragraph).height);
    expect(marked).toBe(plain);
    expect(report).not.toHaveBeenCalled();
    report.mockRestore();
  });

  test("a number stays on the line of its word, and a comma on the line of its mark", async () => {
    await render(
      <p style={{ font: "20px/1.55 Georgia" }}>
        It was made by accident in <b>Berlin</b>
        <Footnote number={1}>One.</Footnote>
        <i>,</i> and called <Footnote word="blue">Two.</Footnote>
        <u>,</u> for a time.
      </p>,
    );
    const paragraph = document.querySelector("p")!;
    const [number, word] = [...document.querySelectorAll(".np-footnote-mark")];
    const middle = (element: Element) => (rectOf(element).top + rectOf(element).bottom) / 2;
    for (let width = 90; width < 420; width++) {
      paragraph.style.width = `${width}px`;
      const [before, after, end] = ["b", "i", "u"].map((name) => middle(paragraph.querySelector(name)!));
      for (const [mark, other] of [
        [number, before],
        [number, after],
        [word, end],
      ] as const) {
        expect(Math.abs(middle(mark!) - other!), `at ${width}px`).toBeLessThan(10);
      }
    }
  });

  test("a mark on two lines opens and closes from both, below the last one", async () => {
    await render(<Long />);
    const lines = [...document.querySelector("label")!.getClientRects()];
    expect(lines.length).toBe(2);
    for (const line of lines) {
      await pressAt(line.right - 6, line.top + line.height / 2);
      expect(isOpen(), `${line.top}`).toBe(true);
      expect(rectOf(panel()).top).toBeGreaterThan(lines[1]!.bottom);
      await pressAt(line.right - 6, line.top + line.height / 2);
      await wait(50);
      expect(isOpen()).toBe(false);
    }
  });

  test("its area is as high as the line, and does not cover the words beside it", async () => {
    await render(
      <ArticleText>
        <p>
          Made in <b>Berlin</b>
          <Footnote number={1}>One.</Footnote> <i>by</i> accident.
        </p>
      </ArticleText>,
    );
    const area = rectOf(button("Note 1").element());
    expect(area.height).toBeGreaterThanOrEqual(24);
    expect(area.width).toBeGreaterThanOrEqual(14);
    expect(area.left).toBeGreaterThanOrEqual(rectOf(document.querySelector("b")!).right - 0.5);
    expect(area.right).toBeLessThanOrEqual(rectOf(document.querySelector("i")!).left + 1);
  });

  test("someone who copies the sentence gets the mark, and not the note", async () => {
    await render(
      <p>
        Prints called <Footnote word="ukiyo-e">Pictures of the floating world.</Footnote>, of the city.
      </p>,
    );
    expect(copyOf(document.querySelector("p")!)).toBe("Prints called ukiyo-e, of the city.");
  });

  test.skipIf(server.browser !== "chromium")("on paper, the note stands in brackets", async () => {
    await render(<Note />);
    expect(copyOf(document.querySelector("p")!)).toBe("Made in Berlin1, by accident. Next");
    await cdp().send("Emulation.setEmulatedMedia", { media: "print" });
    expect(copyOf(document.querySelector("p")!)).toBe("Made in Berlin1 (Bartoll, the source.), by accident. Next");
    expect(getComputedStyle(panel()).position).toBe("static");
    await cdp().send("Emulation.setEmulatedMedia", { media: "" });
  });

  test("the styles of an article do not reach the note", async () => {
    await render(
      <ArticleText>
        <h2>
          <Footnote word="Berlin">
            A <b>city</b>. <code>1704</code>
          </Footnote>
        </h2>
      </ArticleText>,
    );
    await button("Berlin").click();
    const { fontSize, fontWeight, letterSpacing, lineHeight } = getComputedStyle(panel());
    expect([fontSize, fontWeight, letterSpacing, lineHeight]).toEqual(["15px", "400", "normal", "21.75px"]);
  });

  test("a press on the mark does not send a form around it", async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    await render(
      <form onSubmit={onSubmit}>
        <Note />
      </form>,
    );
    await button("Note 1").click();
    expect(isOpen()).toBe(true);
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("in other components", () => {
  test.each([
    ["a dialog", Dialog],
    ["a drawer", Drawer],
  ])("in %s, Escape closes only the popover first, and focus goes back to its button", async (_, Outer) => {
    await render(<Inside in={Outer} />);
    await button("Open").click();
    await button("Share").click();
    expect(isOpen()).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(isOpen()).toBe(false);
    expect(document.querySelector("dialog")!.open).toBe(true);
    await expect.element(button("Share")).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await expect.poll(() => document.querySelector("dialog")!.open).toBe(false);
    await expect.element(button("Open")).toHaveFocus();
  });

  test("a link that is followed closes the drawer around it too", async () => {
    await render(<Inside in={Drawer} />);
    await button("Open").click();
    await button("Share").click();
    await link("Email").click();
    expect(isOpen()).toBe(false);
    expect(document.querySelector("dialog")!.open).toBe(false);
  });

  test("in the site header, every row keeps its own look and its words on one line", async () => {
    await page.viewport(1000, 700);
    await render(<AccountExample />);
    await button("Account").click();
    const rows = [...panel().querySelectorAll("a, button")].map(rectOf);
    for (const { height, width } of rows) {
      expect(height).toBeCloseTo(44, 0);
      expect(width).toBeCloseTo(rows[0]!.width, 0);
    }
    expect(rectOf(panel()).right).toBeCloseTo(rectOf(button("Account").element()).right, 0);
  });
});

test.each([
  ["light", ["rgb(255, 255, 255)", "rgb(23, 23, 23)"]],
  ["dark", ["rgb(18, 18, 18)", "rgb(242, 241, 238)"]],
])("it has the colours of a %s page, and is white on a block", async (scheme, expected) => {
  await render(
    <div data-np-scheme={scheme}>
      <Popover id="page" label="Page" />
      <div data-np-block="pink">
        <Popover id="block" label="Block" />
      </div>
    </div>,
  );
  const colours = (id: string) => {
    const { backgroundColor, color } = getComputedStyle(document.getElementById(id)!);
    return [backgroundColor, color];
  };
  expect(colours("page")).toEqual(expected);
  expect(colours("block")).toEqual(["rgb(255, 255, 255)", "rgb(23, 23, 23)"]);
});

test("the share example says that the link is copied, and starts again the next time", async () => {
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  await render(<ShareExample />);
  await button("Share this story").click();
  await button("Copy the link").click();
  await expect.element(page.getByRole("status")).toHaveTextContent("Link copied.");
  expect(writeText).toHaveBeenCalledTimes(1);
  await userEvent.keyboard("{Escape}");
  await button("Share this story").click();
  await expect.element(page.getByRole("status")).toHaveTextContent("");
});

test("the types stop a footnote without a mark, or with two", () => {
  // @ts-expect-error: it needs a number or a word
  const none = <Footnote>A.</Footnote>;
  const marks = { number: 1, word: "Berlin" };
  // @ts-expect-error: not both
  const both = <Footnote {...marks}>A.</Footnote>;
  expect([none, both]).toHaveLength(2);
});
