import { type ComponentProps, createRef, type FormEvent, useState } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Dialog } from "../dialog/index.ts";
import { Drawer } from "../drawer/index.ts";
import { Field } from "../field/index.ts";
import InAHeader from "./examples/in-a-header.tsx";
import { SearchField, type SearchFieldProps, type SearchFieldSuggestion } from "./index.ts";

const html = document.documentElement;
const combobox = () => page.getByRole("combobox");
const input = () => document.querySelector("input")!;
const listbox = () => page.getByRole("listbox");
const option = (name: string | RegExp) => page.getByRole("option", { name });
const button = (name: string) => page.getByRole("button", { name, exact: true });
const panel = () => document.querySelector<HTMLElement>(".np-search-field-panel");
const status = () => document.querySelector("[role=status]")!.textContent;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const activeText = () => {
  const id = input().getAttribute("aria-activedescendant");
  return id === null ? null : document.getElementById(id)!.firstElementChild!.textContent;
};

const works: SearchFieldSuggestion[] = [
  { text: "Katsushika Hokusai", note: "Artist", href: "#hokusai" },
  { text: "waves" },
  { text: "Under the Wave", note: "Woodcut", href: "#under-the-wave" },
];

const many = Array.from({ length: 30 }, (_, index) => ({ text: "Untitled", note: `Woodcut ${index + 1}` }));

afterEach(async () => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  html.style.fontSize = "";
  html.dir = "";
  history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);
  await page.viewport(414, 896);
});

function Search({
  onSearch,
  start = "",
  ...props
}: Partial<SearchFieldProps> & { onSearch?: (sent: unknown, held: string) => void; start?: string }) {
  const [words, setWords] = useState(start);
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch?.(new FormData(event.currentTarget).get("q"), words);
  };
  return (
    <form action="/search" onSubmit={send}>
      <Field label="Search the collection">
        <SearchField
          name="q"
          value={words}
          onChange={(event) => setWords(event.target.value)}
          suggestions={works}
          {...props}
        />
      </Field>
    </form>
  );
}

interface RouterLinkProps extends ComponentProps<"a"> {
  to: string;
  goTo: (to: string) => void;
}

const RouterLink = ({ to, goTo, ...props }: RouterLinkProps) => (
  <a
    {...props}
    href={to}
    onClick={(event) => {
      event.preventDefault();
      goTo(to);
    }}
  />
);

function Filtered() {
  const [words, setWords] = useState("");
  return (
    <SearchField
      aria-label="Search"
      value={words}
      onChange={(event) => setWords(event.target.value)}
      suggestions={works.filter(({ text }) => text.toLowerCase().includes(words))}
    />
  );
}

describe("as a plain search box", () => {
  test("it is a search box with a name, a button and no list", async () => {
    await render(
      <Field label="Search the magazine" hint="A name or a place.">
        <SearchField name="q" />
      </Field>,
    );
    const box = page.getByRole("searchbox", { name: "Search the magazine" });
    await expect.element(box).toHaveAccessibleDescription("A name or a place.");
    await box.fill("blue");
    expect(input()).not.toHaveAttribute("aria-expanded");
    expect(input()).not.toHaveAttribute("aria-controls");
    expect(document.querySelector("[role=status]")).toBeNull();
    expect(button("Search").element()).toHaveAttribute("type", "submit");
  });

  test("without JavaScript it sends the words with a normal address, and has no button that does nothing", async () => {
    const css = [...document.styleSheets]
      .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText))
      .join("\n");
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-same-origin allow-forms");
    frame.srcdoc = `<style>${css}</style>${renderToString(
      <form action="/search">
        <SearchField aria-label="Search" name="q" defaultValue="Berlin blue" suggestions={[]} />
      </form>,
    )}`;
    const loaded = () => new Promise((resolve) => frame.addEventListener("load", resolve, { once: true }));
    const first = loaded();
    document.body.append(frame);
    await first;
    const inside = frame.contentDocument!;
    expect(inside.querySelector<HTMLElement>(".np-search-field-clear")!.offsetHeight).toBe(0);
    const second = loaded();
    inside.querySelector<HTMLElement>(".np-search-field-submit")!.click();
    await second;
    const { pathname, search } = frame.contentWindow!.location;
    expect(pathname + search).toBe("/search?q=Berlin+blue");
    frame.remove();
  });
});

describe("sending the words", () => {
  test.each([
    ["Enter", () => userEvent.keyboard("{Enter}")],
    ["the button", () => button("Search").click()],
  ])("%s sends what was typed, and closes the list", async (_, send) => {
    const onSearch = vi.fn();
    await render(<Search onSearch={onSearch} />);
    await userEvent.type(combobox(), "wav");
    await expect.element(listbox()).toBeVisible();
    await send();
    expect(onSearch).toHaveBeenCalledExactlyOnceWith("wav", "wav");
    await expect.element(listbox()).not.toBeInTheDocument();
  });

  test.each([
    ["the keyboard", () => userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}")],
    ["the mouse", () => option("waves").click()],
  ])("words chosen with %s are sent, and the site's own state has them too", async (_, choose) => {
    const onSearch = vi.fn();
    await render(<Search onSearch={onSearch} />);
    await userEvent.type(combobox(), "wav");
    await choose();
    expect(onSearch).toHaveBeenCalledExactlyOnceWith("waves", "waves");
    await expect.element(combobox()).toHaveValue("waves");
    await expect.element(combobox()).toHaveFocus();
    await expect.element(listbox()).not.toBeInTheDocument();
  });

  test("it works without a state of the site's own", async () => {
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return new FormData(event.currentTarget).get("q");
    });
    await render(
      <form onSubmit={onSubmit}>
        <SearchField aria-label="Search" name="q" suggestions={works} />
      </form>,
    );
    await userEvent.type(combobox(), "wav");
    await option("waves").click();
    expect(onSubmit).toHaveReturnedWith("waves");
  });

  test("a key that belongs to an input method does nothing here", async () => {
    const onSearch = vi.fn();
    await render(<Search onSearch={onSearch} />);
    await userEvent.type(combobox(), "wav");
    await userEvent.keyboard("{ArrowDown}");
    for (const init of [{ isComposing: true }, { keyCode: 229 }]) {
      for (const key of ["Enter", "ArrowDown", "Escape"]) {
        const press = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
        input().dispatchEvent(press);
        expect(press.defaultPrevented).toBe(false);
      }
    }
    await wait(50);
    expect(activeText()).toBe("Katsushika Hokusai");
    expect(location.hash).toBe("");
    expect(onSearch).not.toHaveBeenCalled();
  });
});

describe("a suggestion that is a page", () => {
  test.each([
    ["the keyboard", () => userEvent.keyboard("{ArrowDown}{Enter}")],
    ["the mouse", () => option(/Hokusai/).click()],
  ])("goes there with %s and does not send the form", async (_, choose) => {
    const onSearch = vi.fn();
    await render(<Search onSearch={onSearch} />);
    await userEvent.type(combobox(), "ho");
    await choose();
    await expect.poll(() => location.hash).toBe("#hokusai");
    expect(onSearch).not.toHaveBeenCalled();
    await expect.element(combobox()).toHaveValue("ho");
    await expect.element(listbox()).not.toBeInTheDocument();
  });

  test("the option is the link itself, with its second line in the name", async () => {
    await render(<Search />);
    await combobox().click();
    const link = option("Katsushika Hokusai Artist").element();
    expect(link.localName).toBe("a");
    expect(link).toHaveAttribute("href", "#hokusai");
    expect(link).toHaveAttribute("tabindex", "-1");
    expect(link.querySelector("a, button")).toBeNull();
  });

  test.each(["Control", "Meta"])("with %s, Enter leaves the choice of a new tab to the browser", async (modifier) => {
    const clicks: MouseEvent[] = [];
    const stop = (event: MouseEvent) => {
      clicks.push(event);
      expect(event.defaultPrevented).toBe(false);
      event.preventDefault();
    };
    window.addEventListener("click", stop);
    await render(<Search />);
    await combobox().click();
    clicks.length = 0;
    await userEvent.keyboard(`{ArrowDown}{${modifier}>}{Enter}{/${modifier}}`);
    window.removeEventListener("click", stop);
    expect(clicks).toHaveLength(1);
    expect(clicks[0]).toMatchObject(modifier === "Control" ? { ctrlKey: true } : { metaKey: true });
    await expect.element(listbox()).toBeVisible();
  });

  test("the Link of a router draws it", async () => {
    const goTo = vi.fn();
    await render(<Search renderLink={({ href, ...props }) => <RouterLink to={href} goTo={goTo} {...props} />} />);
    await combobox().click();
    await userEvent.keyboard("{ArrowUp}{Enter}");
    expect(goTo).toHaveBeenCalledExactlyOnceWith("#under-the-wave");
    expect(location.hash).toBe("");
    await expect.element(listbox()).not.toBeInTheDocument();
  });
});

describe("the list", () => {
  test("it opens while typing, says so, and nothing in it is chosen", async () => {
    await render(<Search />);
    const box = page.getByRole("combobox", { name: "Search the collection" });
    await expect.element(box).toHaveAttribute("aria-expanded", "false");
    expect(input()).toHaveAttribute("aria-autocomplete", "list");
    expect(input()).not.toHaveAttribute("aria-controls");
    await userEvent.type(box, "w");
    await expect.element(box).toHaveAttribute("aria-expanded", "true");
    expect(input().getAttribute("aria-controls")).toBe(listbox().element().id);
    await expect.element(page.getByRole("listbox", { name: "3 suggestions" })).toBeVisible();
    expect(document.querySelectorAll("[aria-selected=true]")).toHaveLength(0);
    expect(activeText()).toBeNull();
  });

  test("focus alone does not open it, a press and an arrow do", async () => {
    await render(<Search />);
    await userEvent.tab();
    await expect.element(combobox()).toHaveFocus();
    expect(panel()).toBeNull();
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");
    await expect.element(listbox()).toBeVisible();
    expect(activeText()).toBeNull();
    await userEvent.keyboard("{Alt>}{ArrowUp}{/Alt}");
    await expect.element(listbox()).not.toBeInTheDocument();
    await combobox().click();
    await expect.element(listbox()).toBeVisible();
  });

  test("the arrows go through it, and past the ends back to the typed words", async () => {
    await render(<Search />);
    await userEvent.type(combobox(), "w");
    const seen = [];
    for (const key of ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowUp", "ArrowUp"]) {
      await userEvent.keyboard(`{${key}}`);
      seen.push(activeText());
    }
    const [hokusai, waves, wave] = works.map(({ text }) => text);
    expect(seen).toEqual([hokusai, waves, wave, null, hokusai, null, wave]);
    expect(document.querySelectorAll("[aria-selected=true]")).toHaveLength(1);
    await expect.element(combobox()).toHaveFocus();
    await expect.element(combobox()).toHaveValue("w");
  });

  test("Home, End, Left and Right move in the words and leave the list", async () => {
    await render(<Search start="wave" />);
    for (const [key, place] of [
      ["Home", 0],
      ["End", 4],
      ["ArrowLeft", 3],
      ["ArrowRight", 4],
    ] as const) {
      await combobox().click();
      if (key === "ArrowRight") input().setSelectionRange(3, 3);
      if (key === "ArrowLeft") input().setSelectionRange(4, 4);
      await userEvent.keyboard("{ArrowDown}");
      expect(activeText()).not.toBeNull();
      const press = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
      input().dispatchEvent(press);
      expect(press.defaultPrevented).toBe(false);
      await expect.poll(activeText).toBeNull();
      await userEvent.keyboard(`{${key}}`);
      if (key === "ArrowLeft" || key === "ArrowRight") expect(input().selectionStart).toBe(place);
    }
  });

  test("Tab leaves it for the next button, also when it is long, and it closes", async () => {
    await render(<Search start="un" suggestions={many} />);
    await combobox().click();
    await expect.element(listbox()).toBeVisible();
    await pressTab();
    await expect.element(button("Clear")).toHaveFocus();
    expect(panel()).toBeNull();
    await pressTab();
    await expect.element(button("Search")).toHaveFocus();
  });

  test("Escape closes it, then empties the box, then does nothing", async () => {
    const pressed: boolean[] = [];
    const note = (event: KeyboardEvent) => void pressed.push(event.defaultPrevented);
    window.addEventListener("keydown", note);
    await render(<Search />);
    await userEvent.type(combobox(), "w");
    pressed.length = 0;
    await userEvent.keyboard("{Escape}");
    await expect.element(listbox()).not.toBeInTheDocument();
    await expect.element(combobox()).toHaveValue("w");
    await userEvent.keyboard("{Escape}");
    await expect.element(combobox()).toHaveValue("");
    await userEvent.keyboard("{Escape}");
    window.removeEventListener("keydown", note);
    expect(pressed).toEqual([true, true, false]);
  });

  test("an answer that comes late never puts another suggestion under Enter", async () => {
    const onSearch = vi.fn();
    const screen = await render(<Search onSearch={onSearch} start="w" />);
    await combobox().click();
    await userEvent.keyboard("{ArrowDown}");
    expect(activeText()).toBe("Katsushika Hokusai");
    await screen.rerender(<Search onSearch={onSearch} start="w" suggestions={[...works]} />);
    expect(activeText()).toBe("Katsushika Hokusai");
    await screen.rerender(<Search onSearch={onSearch} start="w" suggestions={[{ text: "wallpaper" }, ...works]} />);
    expect(activeText()).toBeNull();
    await userEvent.keyboard("{Enter}");
    expect(onSearch).toHaveBeenCalledExactlyOnceWith("w", "w");
  });

  test("the active one is always in view", async () => {
    await page.viewport(414, 500);
    await render(<Search start="un" suggestions={many} />);
    await combobox().click();
    const isInView = () => {
      const list = panel()!.getBoundingClientRect();
      const row = document.querySelector("[aria-selected=true]")!.getBoundingClientRect();
      return row.top >= list.top && row.bottom <= list.bottom && list.bottom <= innerHeight;
    };
    await userEvent.keyboard("{ArrowUp}");
    await expect.poll(isInView).toBe(true);
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect.poll(isInView).toBe(true);
  });

  test("the active one differs by more than colour", async () => {
    await render(<Search />);
    await combobox().click();
    await userEvent.keyboard("{ArrowDown}");
    const [first, second] = [...document.querySelectorAll("[role=option]")];
    expect(getComputedStyle(first!).backgroundColor).toBe("rgb(23, 23, 23)");
    expect(getComputedStyle(first!).color).toBe("rgb(255, 255, 255)");
    expect(getComputedStyle(first!.firstElementChild!).textDecorationLine).toBe("underline");
    expect(getComputedStyle(second!.firstElementChild!).textDecorationLine).toBe("none");
  });

  test.each(["disabled", "readOnly"])("it stays closed when the box is %s", async (state) => {
    await render(<Search start="w" {...{ [state]: true }} />);
    await userEvent.click(combobox(), { force: true });
    await userEvent.keyboard("{ArrowDown}{Escape}");
    expect(panel()).toBeNull();
    expect(input().value).toBe("w");
    expect(document.querySelector(".np-search-field-clear")).toBeNull();
  });
});

describe("the button that empties the box", () => {
  test("it is there while there are words, and keeps focus in the box", async () => {
    const onChange = vi.fn();
    await render(
      <SearchField aria-label="Search" suggestions={works} onChange={(event) => onChange(event.target.value)} />,
    );
    expect(button("Clear").elements()).toHaveLength(0);
    await userEvent.type(combobox(), "w");
    await button("Clear").click();
    expect(onChange).toHaveBeenLastCalledWith("");
    await expect.element(combobox()).toHaveValue("");
    await expect.element(combobox()).toHaveFocus();
    expect(panel()).toBeNull();
    expect(button("Clear").elements()).toHaveLength(0);
  });

  test("it also knows words that were not typed, and a form that is reset", async () => {
    const ref = createRef<HTMLInputElement>();
    await render(
      <form>
        <SearchField ref={ref} aria-label="Search" />
      </form>,
    );
    ref.current!.value = "blue";
    await expect.element(button("Clear")).toBeVisible();
    ref.current!.form!.reset();
    await expect.poll(() => button("Clear").elements()).toHaveLength(0);
  });
});

describe("waiting, and finding nothing", () => {
  test("it shows that it is searching only when the answer is slow, then that there is nothing", async () => {
    const screen = await render(<Search suggestions={[]} loading />);
    await userEvent.type(combobox(), "z");
    expect(panel()).toBeNull();
    await expect.poll(() => panel()?.textContent).toBe("Searching…");
    await expect.element(combobox()).toHaveAttribute("aria-expanded", "false");
    await screen.rerender(<Search suggestions={[]} />);
    expect(panel()!.textContent).toBe("No suggestions");
    await userEvent.keyboard("{Escape}");
    expect(panel()).toBeNull();
    await expect.element(combobox()).toHaveValue("z");
  });

  test("older suggestions stay while new ones are on their way", async () => {
    const screen = await render(<Search />);
    await userEvent.type(combobox(), "w");
    await screen.rerender(<Search loading />);
    await wait(400);
    expect(option("waves").elements()).toHaveLength(1);
    expect(document.body.textContent).not.toContain("Searching…");
  });

  test("an empty box finds nothing to say", async () => {
    await render(<Search suggestions={[]} />);
    await userEvent.type(combobox(), " ");
    await wait(400);
    expect(panel()).toBeNull();
  });

  test("while someone types, screen readers hear one number and not one for each letter", async () => {
    const said: string[] = [];
    await render(<Filtered />);
    const observer = new MutationObserver(() => said.push(status()!));
    observer.observe(document.querySelector("[role=status]")!, { childList: true, characterData: true, subtree: true });
    await combobox().click();
    for (const letter of "waves") {
      await userEvent.keyboard(letter);
      await wait(80);
    }
    expect(said).toEqual([]);
    await expect.poll(status).toBe("1 suggestion");
    observer.disconnect();
    expect(said).toEqual(["1 suggestion"]);
  });

  test("every word can be replaced", async () => {
    const words = {
      searchText: "Rechercher",
      clearText: "Effacer",
      loadingText: "Recherche en cours…",
      countText: ({ total }: { total: number }) => (total ? `${total} idées` : "Rien"),
    };
    const screen = await render(<Search {...words} />);
    await userEvent.type(combobox(), "w");
    expect(button("Rechercher").elements()).toHaveLength(1);
    expect(button("Effacer").elements()).toHaveLength(1);
    await expect.element(page.getByRole("listbox", { name: "3 idées" })).toBeVisible();
    await screen.rerender(<Search {...words} suggestions={[]} />);
    await expect.poll(() => panel()?.textContent).toBe("Rien");
    await screen.rerender(<Search {...words} suggestions={[]} loading />);
    await expect.poll(status).toBe("Recherche en cours…");
  });
});

describe("in a dialog", () => {
  test.each([
    ["Dialog", Dialog],
    ["Drawer", Drawer],
  ])("the first Escape closes the list and not the %s", async (_, Around) => {
    const onClose = vi.fn();
    await render(
      <Around open title="Search" onClose={onClose}>
        <Search />
      </Around>,
    );
    await userEvent.type(combobox(), "w");
    await expect.element(listbox()).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(listbox()).not.toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await expect.element(combobox()).toHaveValue("");
    await wait(50);
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await expect.poll(() => onClose.mock.calls.length).toBe(1);
  });

  test("the list reaches past the edge of the dialog, and a press on it does not close the dialog", async () => {
    const onClose = vi.fn();
    const onSearch = vi.fn();
    await render(
      <Dialog open title="Search" onClose={onClose}>
        <Search onSearch={onSearch} />
      </Dialog>,
    );
    await Promise.all(document.getAnimations().map(({ finished }) => finished));
    await userEvent.type(combobox(), "w");
    const last = option("waves").element().getBoundingClientRect();
    expect(last.bottom).toBeGreaterThan(document.querySelector("dialog")!.getBoundingClientRect().bottom);
    const hit = document.elementFromPoint(last.left + 20, last.bottom - 4)!;
    expect(panel()!.contains(hit)).toBe(true);
    await option("waves").click();
    expect(onSearch).toHaveBeenCalledExactlyOnceWith("waves", "waves");
    expect(onClose).not.toHaveBeenCalled();
  });
});

/** As in a browser that does not know anchor positioning yet. */
function forgetAnchors(rules: CSSRuleList | undefined): boolean {
  return [...(rules ?? [])].some((rule, index) => {
    if (rule instanceof CSSSupportsRule && rule.cssText.includes(".np-search-field-panel")) {
      const parent = (rule.parentRule as CSSGroupingRule | null) ?? rule.parentStyleSheet!;
      parent.deleteRule(index);
      onTestFinished(() => void parent.insertRule(rule.cssText, index));
      return true;
    }
    return forgetAnchors((rule as CSSGroupingRule).cssRules);
  });
}

const withoutPopover = "without anchor positioning and popover";

const ways = [
  ["in a new browser", () => {}],
  [
    "without anchor positioning",
    () => expect([...document.styleSheets].some((sheet) => forgetAnchors(sheet.cssRules))).toBe(true),
  ],
  [
    withoutPopover,
    () => {
      const { showPopover } = HTMLElement.prototype;
      Reflect.deleteProperty(HTMLElement.prototype, "showPopover");
      onTestFinished(() => void Object.assign(HTMLElement.prototype, { showPopover }));
    },
  ],
] as const;

describe.each(ways)("its place, %s", (way, prepare) => {
  const isUnderTheBox = () => {
    const box = document.querySelector(".np-search-field-box")!.getBoundingClientRect();
    const list = panel()!.getBoundingClientRect();
    const gap = Number.parseFloat(getComputedStyle(html).fontSize) / 2;
    expect(Math.abs(list.top - box.bottom - gap)).toBeLessThan(1);
    expect(list.left).toBeCloseTo(box.left, 0);
    expect(list.width).toBeCloseTo(box.width, 0);
  };

  test("it is under the box and as wide, in both directions of reading", async () => {
    prepare();
    for (const dir of ["ltr", "rtl"]) {
      html.dir = dir;
      const screen = await render(
        <div style={{ paddingInline: "10px 70px" }}>
          <Search />
        </div>,
      );
      await combobox().click();
      expect(panel()!.matches(":popover-open")).toBe(way !== withoutPopover);
      isUnderTheBox();
      await screen.unmount();
    }
  });

  test("it follows the box when the page scrolls", async () => {
    prepare();
    await render(
      <div style={{ paddingBlock: "300px 2000px" }}>
        <Search />
      </div>,
    );
    await combobox().click();
    scrollBy(0, 120);
    await wait(100);
    isUnderTheBox();
  });

  test.skipIf(way === withoutPopover)("in a small dialog, all of it can be reached", async () => {
    prepare();
    await page.viewport(320, 568);
    await render(
      <Dialog open title="Search">
        <Search start="un" suggestions={many} />
      </Dialog>,
    );
    await combobox().click();
    await userEvent.keyboard("{ArrowUp}");
    await wait(100);
    const row = document.querySelector("[aria-selected=true]")!.getBoundingClientRect();
    expect(row.top).toBeGreaterThanOrEqual(0);
    expect(row.bottom).toBeLessThanOrEqual(568);
    expect(panel()!.contains(document.elementFromPoint(row.left + 20, row.top + row.height / 2))).toBe(true);
  });

  test.skipIf(way === withoutPopover)(
    "it ends above the keyboard of a phone, and goes above the box when there is more room",
    async () => {
      prepare();
      const phone = Object.assign(new EventTarget(), { offsetTop: 0, height: 420 });
      vi.stubGlobal("visualViewport", phone);
      await render(
        <div style={{ paddingBlock: "100px 1000px" }}>
          <Search start="un" suggestions={many} />
        </div>,
      );
      await combobox().click();
      const place = () => {
        const box = document.querySelector(".np-search-field-box")!.getBoundingClientRect();
        return { box, list: panel()!.getBoundingClientRect() };
      };
      expect(place().list.bottom).toBeLessThanOrEqual(420);
      expect(place().list.top).toBeGreaterThan(place().box.bottom);
      phone.offsetTop = -190;
      phone.dispatchEvent(new Event("resize"));
      await expect.poll(() => Math.round(place().box.top - place().list.bottom)).toBe(8);
      expect(place().list.left).toBeCloseTo(place().box.left, 0);
    },
  );

  test("on a narrow page with text twice as large, nothing sticks out", async () => {
    prepare();
    await page.viewport(320, 640);
    html.style.fontSize = "200%";
    await render(
      <Search
        start="Rindfleischetikettierungsüberwachungsaufgabe"
        suggestions={[{ text: "Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz", note: "Gesetz" }]}
      />,
    );
    await combobox().click();
    isUnderTheBox();
    expect(html.scrollWidth).toBeLessThanOrEqual(320);
    expect(input().clientWidth).toBeGreaterThan(60);
    expect(panel()!.scrollWidth).toBeLessThanOrEqual(panel()!.clientWidth);
  });
});

test("it is not cut off in a header, and its links keep their own look", async () => {
  await render(<InAHeader />);
  await combobox().click();
  const last = option("shows this week").element().getBoundingClientRect();
  expect(panel()!.contains(document.elementFromPoint(last.left + 9, last.bottom - 5))).toBe(true);
});

test.each(["base", "large"] as const)("every target is large enough at size %s", async (size) => {
  await render(<Search start="w" size={size} />);
  await combobox().click();
  const box = document.querySelector(".np-search-field-box")!.getBoundingClientRect();
  expect(box.height).toBeCloseTo(size === "large" ? 64 : 44, 0);
  for (const target of document.querySelectorAll("button, [role=option]")) {
    const { width, height } = target.getBoundingClientRect();
    expect(Math.min(width, height)).toBeGreaterThanOrEqual(44);
  }
  expect(Number.parseFloat(getComputedStyle(input()).fontSize)).toBeGreaterThanOrEqual(16);
});

test("focus shows around the whole box, and a mistake moves nothing", async () => {
  const screen = await render(<Search />);
  const place = () => button("Search").element().getBoundingClientRect().toJSON();
  const before = place();
  await userEvent.tab();
  expect(getComputedStyle(document.querySelector(".np-search-field-box")!)).toMatchObject({
    outlineStyle: "solid",
    outlineWidth: "3px",
  });
  await screen.rerender(<Search aria-invalid />);
  expect(getComputedStyle(document.querySelector(".np-search-field-box")!).borderTopWidth).toBe("2px");
  expect(place()).toEqual(before);
});
