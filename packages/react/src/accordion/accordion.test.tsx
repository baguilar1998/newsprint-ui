import { type ReactNode, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import LinkToAPart from "./examples/link-to-a-part.tsx";
import YourOwnState from "./examples/your-own-state.tsx";
import { Accordion, AccordionItem } from "./index.ts";

const item = (id: string) => document.getElementById(id) as HTMLDetailsElement;
const summary = (id: string) => item(id).querySelector("summary") as HTMLElement;
const title = (id: string) => summary(id).querySelector("h3") as HTMLElement;
const isOpen = (...ids: string[]) => ids.map((id) => item(id).open);
const settle = () => wait(400);
const wait = (time = 100) => new Promise((resolve) => setTimeout(resolve, time));

const clearAddress = () => history.replaceState(history.state, "", location.pathname + location.search);
beforeEach(clearAddress);
afterEach(() => {
  clearAddress();
  scrollTo({ top: 0, behavior: "instant" });
});

function Three({ oneAtATime, prefix = "" }: { oneAtATime?: boolean; prefix?: string }) {
  return (
    <Accordion oneAtATime={oneAtATime}>
      <AccordionItem title="Hours" id={`${prefix}hours`}>
        From 10 to 18.
      </AccordionItem>
      <AccordionItem title="Tickets" id={`${prefix}tickets`}>
        Free on Sundays.
      </AccordionItem>
      <AccordionItem title="Access" id={`${prefix}access`}>
        Every room is on the ground floor.
      </AccordionItem>
    </Accordion>
  );
}

function OneOpen() {
  const [open, setOpen] = useState("hours");
  return ["hours", "tickets"].map((id) => (
    <AccordionItem
      key={id}
      id={id}
      title={id}
      open={open === id}
      onToggle={(event) => event.currentTarget.open && setOpen(id)}
    >
      Words.
    </AccordionItem>
  ));
}

describe("opening and closing", () => {
  test("several can be open at once", async () => {
    await render(<Three />);
    await userEvent.click(summary("hours"));
    await userEvent.click(summary("access"));
    expect(isOpen("hours", "tickets", "access")).toEqual([true, false, true]);
    await expect.element(page.getByText("From 10 to 18.")).toBeVisible();
    await expect.element(page.getByText("Free on Sundays.")).not.toBeVisible();
    await userEvent.click(summary("hours"));
    expect(isOpen("hours", "tickets", "access")).toEqual([false, false, true]);
  });

  test("one at a time closes the others, and the open one can be closed too", async () => {
    await render(<Three oneAtATime />);
    await userEvent.click(summary("hours"));
    await userEvent.click(summary("access"));
    expect(isOpen("hours", "tickets", "access")).toEqual([false, false, true]);
    await userEvent.click(summary("access"));
    expect(isOpen("hours", "tickets", "access")).toEqual([false, false, false]);
  });

  test("two accordions with one at a time leave each other alone", async () => {
    await render(
      <>
        <Three oneAtATime prefix="a-" />
        <Three oneAtATime prefix="b-" />
      </>,
    );
    await userEvent.click(summary("a-hours"));
    await userEvent.click(summary("b-access"));
    expect(isOpen("a-hours", "b-access")).toEqual([true, true]);
  });

  test("an item's own name wins", async () => {
    await render(
      <>
        <AccordionItem title="Alone" id="alone" name="mine">
          First.
        </AccordionItem>
        <Accordion oneAtATime>
          <AccordionItem title="In a group" id="grouped" name="mine">
            Second.
          </AccordionItem>
          <AccordionItem title="Without" id="without">
            Third.
          </AccordionItem>
        </Accordion>
      </>,
    );
    await userEvent.click(summary("alone"));
    await userEvent.click(summary("without"));
    expect(isOpen("alone", "without")).toEqual([true, true]);
    await userEvent.click(summary("grouped"));
    expect(isOpen("alone", "grouped", "without")).toEqual([false, true, true]);
  });

  test("an accordion or a single item inside a part does not close that part", async () => {
    await render(
      <Accordion oneAtATime>
        <AccordionItem title="Outside" id="outside">
          <AccordionItem title="Single" id="single">
            More.
          </AccordionItem>
          <Accordion>
            <AccordionItem title="Inside" id="inside">
              Even more.
            </AccordionItem>
          </Accordion>
        </AccordionItem>
      </Accordion>,
    );
    for (const id of ["outside", "single", "inside"]) await userEvent.click(summary(id));
    expect(isOpen("outside", "single", "inside")).toEqual([true, true, true]);
  });

  test.each(["{Enter}", " "])("the keyboard opens and closes it with %j", async (key) => {
    await render(<Three oneAtATime />);
    await pressTab();
    expect(document.activeElement).toBe(summary("hours"));
    await userEvent.keyboard(key);
    expect(isOpen("hours")).toEqual([true]);
    await pressTab();
    expect(document.activeElement).toBe(summary("tickets"));
    await userEvent.keyboard(key);
    expect(isOpen("hours", "tickets")).toEqual([false, true]);
    await userEvent.keyboard(key);
    expect(isOpen("hours", "tickets")).toEqual([false, false]);
  });

  test("Tab skips a link in a closed part and reaches it in an open one", async () => {
    await render(
      <AccordionItem title="Hours" id="hours">
        <a href="#map">Map</a>
      </AccordionItem>,
    );
    await pressTab();
    await userEvent.keyboard("{Enter}");
    await settle();
    await pressTab();
    expect(document.activeElement).toHaveTextContent("Map");
    await userEvent.click(summary("hours"));
    await settle();
    await pressTab();
    expect(document.activeElement).not.toHaveTextContent("Map");
  });
});

describe("your own state", () => {
  test("a button and the title both change it", async () => {
    await render(<YourOwnState />);
    const details = document.querySelector("details") as HTMLDetailsElement;
    await page.getByRole("button", { name: "Show the sources" }).click();
    await vi.waitFor(() => expect(details.open).toBe(true));
    await userEvent.click(details.querySelector("summary") as HTMLElement);
    await expect.element(page.getByRole("button", { name: "Show the sources" })).toBeVisible();
    expect(details.open).toBe(false);
  });

  test("onToggle hears a press, and a part that closes because another opened", async () => {
    const onToggle = vi.fn();
    const report = (id: string) => (event: { currentTarget: HTMLDetailsElement }) =>
      onToggle(id, event.currentTarget.open);
    await render(
      <Accordion oneAtATime>
        <AccordionItem title="Hours" id="hours" onToggle={report("hours")}>
          From 10.
        </AccordionItem>
        <AccordionItem title="Tickets" id="tickets" onToggle={report("tickets")}>
          Free.
        </AccordionItem>
      </Accordion>,
    );
    await userEvent.click(summary("hours"));
    await vi.waitFor(() => expect(onToggle.mock.calls).toEqual([["hours", true]]));
    onToggle.mockClear();
    await userEvent.click(summary("tickets"));
    await vi.waitFor(() => expect(onToggle).toHaveBeenCalledTimes(2));
    expect(onToggle).toHaveBeenCalledWith("hours", false);
    expect(onToggle).toHaveBeenCalledWith("tickets", true);
  });

  test("your state can keep one of several open", async () => {
    await render(<OneOpen />);
    await userEvent.click(summary("tickets"));
    await vi.waitFor(() => expect(isOpen("hours", "tickets")).toEqual([false, true]));
  });

  test("a part stays as the reader left it when the page draws again", async () => {
    const { rerender } = await render(<AccordionItem title="Hours" id="hours" open />);
    await userEvent.click(summary("hours"));
    await rerender(<AccordionItem title="Opening hours" id="hours" open />);
    expect(title("hours")).toHaveTextContent("Opening hours");
    expect(isOpen("hours")).toEqual([false]);
  });

  test.each([true, false])("your own onClick can stop it, one at a time: %s", async (oneAtATime) => {
    await render(
      <Accordion oneAtATime={oneAtATime}>
        <AccordionItem title="Hours" id="hours" onClick={(event) => event.preventDefault()}>
          From 10.
        </AccordionItem>
      </Accordion>,
    );
    await userEvent.click(summary("hours"));
    expect(isOpen("hours")).toEqual([false]);
  });

  test("a link inside the title still works with one at a time", async () => {
    await render(
      <Accordion oneAtATime>
        <AccordionItem title={<a href="#elsewhere">Hours</a>} id="hours">
          From 10.
        </AccordionItem>
      </Accordion>,
    );
    await page.getByRole("link", { name: "Hours" }).click();
    await vi.waitFor(() => expect(location.hash).toBe("#elsewhere"));
  });
});

describe("the pressed title stays in place when a long part above it closes", () => {
  const long = <div style={{ height: 1200 }}>A long text.</div>;
  const parts = (
    <Accordion oneAtATime>
      <AccordionItem title="Long" id="long" open>
        {long}
      </AccordionItem>
      <AccordionItem title="Next" id="next">
        {long}
      </AccordionItem>
    </Accordion>
  );
  const top = () => Math.round(summary("next").getBoundingClientRect().top);

  test.each([
    ["the mouse", () => userEvent.click(summary("next"))],
    ["Enter", () => userEvent.keyboard("{Enter}")],
    ["Space", () => userEvent.keyboard(" ")],
  ])("on the page, with %s", async (_, press) => {
    await render(
      <div style={{ paddingBlock: 1500 }}>
        <style>{"html { scroll-behavior: smooth }"}</style>
        {parts}
      </div>,
    );
    summary("next").focus({ preventScroll: true });
    scrollBy({ top: top() - 200, behavior: "instant" });
    expect(top()).toBe(200);

    const seen = new Set<number>();
    let watching = true;
    const watch = () => {
      const channel = new MessageChannel();
      channel.port1.onmessage = () => seen.add(top());
      channel.port2.postMessage("after this frame is painted");
      if (watching) requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
    await wait();
    await press();
    await wait(600);
    watching = false;
    expect(isOpen("long", "next")).toEqual([false, true]);
    // The page scrolls by whole pixels, so half a pixel can be left over on the way.
    for (const place of seen) expect(Math.abs(place - 200), [...seen].join()).toBeLessThanOrEqual(1);
    expect(document.documentElement.style.length).toBe(0);
  });

  test("the page stays where it is when the accordion goes away while it moves", async () => {
    const page = (accordion: ReactNode) => <div style={{ paddingBlock: 1500 }}>{accordion}</div>;
    const { rerender } = await render(page(parts));
    scrollBy({ top: top() - 200, behavior: "instant" });
    await userEvent.click(summary("next"));
    await rerender(page(null));
    await wait(50);
    const before = scrollY;
    await wait(400);
    expect(scrollY).toBe(before);
    expect(document.documentElement.style.length).toBe(0);
  });

  test("in a box that scrolls by itself", async () => {
    await render(
      <div id="box" style={{ height: 400, overflow: "auto" }}>
        <div style={{ paddingBlock: 1500 }}>{parts}</div>
      </div>,
    );
    const before = scrollY;
    const box = item("box");
    box.scrollTop += summary("next").getBoundingClientRect().top - box.getBoundingClientRect().top - 100;
    const start = top();
    await userEvent.click(summary("next"));
    for (const time of [50, 100, 400]) {
      await wait(time);
      expect(Math.abs(top() - start)).toBeLessThanOrEqual(1);
    }
    expect(isOpen("long", "next")).toEqual([false, true]);
    expect(scrollY).toBe(before);
  });
});

describe("movement", () => {
  const heightOf = (id: string) => item(id).getBoundingClientRect().height;
  const heights = async (id: string) => {
    const seen: number[] = [];
    const end = performance.now() + 500;
    while (performance.now() < end) {
      seen.push(Math.round(heightOf(id)));
      await new Promise(requestAnimationFrame);
    }
    return [...new Set(seen)];
  };
  const tall = (
    <AccordionItem title="Hours" id="hours">
      <div style={{ height: 300 }}>From 10 to 18.</div>
    </AccordionItem>
  );

  test("a part grows when it opens and shrinks when it closes", async () => {
    await render(tall);
    const closed = heightOf("hours");
    await userEvent.click(summary("hours"));
    const opening = await heights("hours");
    expect(opening.length).toBeGreaterThan(4);
    expect(opening).toEqual(opening.toSorted((a, b) => a - b));
    expect(heightOf("hours")).toBeGreaterThan(closed + 300);

    await userEvent.click(summary("hours"));
    const closing = await heights("hours");
    expect(closing.length).toBeGreaterThan(4);
    expect(closing).toEqual(closing.toSorted((a, b) => b - a));
    expect(heightOf("hours")).toBe(closed);
  });

  test("an open part does not cut off what sticks out, such as a focus outline", async () => {
    await render(tall);
    const content = getComputedStyle(item("hours"), "::details-content");
    expect(content.overflowX).toBe("clip");
    await userEvent.click(summary("hours"));
    await expect.poll(() => content.overflowX).toBe("visible");
  });

  test("a part that starts open does not move", async () => {
    await render(
      <AccordionItem title="Hours" id="hours" open>
        <div style={{ height: 300 }}>From 10 to 18.</div>
      </AccordionItem>,
    );
    expect(await heights("hours")).toHaveLength(1);
  });

  test("a link opens a part at once, and leaves nothing behind for the next press", async () => {
    await render(
      <>
        <a href="#hours">Go</a>
        {tall}
      </>,
    );
    (page.getByRole("link").element() as HTMLElement).click();
    expect(heightOf("hours")).toBeGreaterThan(300);
    expect(await heights("hours")).toHaveLength(1);
    expect(item("hours").style.length).toBe(0);
    await userEvent.click(summary("hours"));
    expect((await heights("hours")).length).toBeGreaterThan(4);
  });
});

describe("links", () => {
  test("a link opens the part, and so does pressing it again after closing it", async () => {
    await render(<LinkToAPart />);
    const link = page.getByRole("link", { name: "step-free access" });
    await link.click();
    expect(isOpen("step-free")).toEqual([true]);
    await vi.waitFor(() => expect(location.hash).toBe("#step-free"));
    await userEvent.click(summary("step-free"));
    expect(isOpen("step-free")).toEqual([false]);
    await link.click();
    expect(isOpen("step-free")).toEqual([true]);
  });

  test("the part is open when the page starts with its address", async () => {
    history.replaceState(history.state, "", "#tickets");
    await render(<Three />);
    expect(isOpen("hours", "tickets", "access")).toEqual([false, true, false]);
  });

  test("a changed address opens it, also for an id with other letters", async () => {
    await render(
      <AccordionItem title="Öffnungszeiten" id="öffnungszeiten-&-preise">
        Ab 10.
      </AccordionItem>,
    );
    location.hash = encodeURIComponent("öffnungszeiten-&-preise");
    await vi.waitFor(() => expect(isOpen("öffnungszeiten-&-preise")).toEqual([true]));
  });

  test("an address with a broken code does nothing", async () => {
    const onError = vi.fn();
    window.addEventListener("error", onError);
    await render(<Three />);
    location.hash = "%E0%A4%A";
    await wait();
    window.removeEventListener("error", onError);
    expect(onError).not.toHaveBeenCalled();
    expect(isOpen("hours", "tickets", "access")).toEqual([false, false, false]);
  });

  test("a router that changes the address without a press opens it", async () => {
    await render(<Three />);
    history.pushState(history.state, "", "#access");
    await vi.waitFor(() => expect(isOpen("access")).toEqual([true]));
  });

  test("a part that the reader closed stays closed when only the rest of the address changes", async () => {
    await render(<Three />);
    history.pushState(history.state, "", "#access");
    await vi.waitFor(() => expect(isOpen("access")).toEqual([true]));
    await userEvent.click(summary("access"));
    const url = new URL(location.href);
    url.searchParams.set("page", "2");
    history.replaceState(history.state, "", url);
    await wait();
    expect(isOpen("access")).toEqual([false]);
    url.searchParams.delete("page");
    history.replaceState(history.state, "", url);
  });

  test("a link to a part inside a closed part opens both", async () => {
    await render(
      <>
        <a href="#inside">Go</a>
        <AccordionItem title="Outside" id="outside">
          <AccordionItem title="Inside" id="inside">
            More.
          </AccordionItem>
        </AccordionItem>
      </>,
    );
    await page.getByRole("link").click();
    await vi.waitFor(() => expect(isOpen("outside", "inside")).toEqual([true, true]));
  });

  test("a link to another page or a new tab leaves the part closed", async () => {
    await render(
      <>
        <Three />
        <a href="/another-page#hours">Another page</a>
        <a href="#hours" target="_blank" rel="noreferrer">
          New tab
        </a>
      </>,
    );
    const stay = (event: Event) => event.preventDefault();
    window.addEventListener("click", stay);
    await page.getByRole("link", { name: "Another page" }).click();
    await page.getByRole("link", { name: "New tab" }).click();
    window.removeEventListener("click", stay);
    expect(isOpen("hours")).toEqual([false]);
  });

  test("a link brings the title into view when the part above it closes", async () => {
    await render(
      <div style={{ paddingBlockEnd: 1500 }}>
        <a href="#next">Go</a>
        <Accordion oneAtATime>
          <AccordionItem title="Long" open>
            <div style={{ height: 1200 }}>A long text.</div>
          </AccordionItem>
          <AccordionItem title="Next" id="next">
            Short.
          </AccordionItem>
        </Accordion>
      </div>,
    );
    await page.getByRole("link").click();
    await wait();
    const { top } = summary("next").getBoundingClientRect();
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(innerHeight);
  });
});

describe("what the browser passes on", () => {
  test.each([undefined, 2, 4] as const)("the title is a heading, level %s", async (level) => {
    await render(<AccordionItem title="Hours" level={level} id="hours" />);
    expect(summary("hours").querySelector(`h${level ?? 3}`)).toHaveTextContent("Hours");
  });

  test("the arrow is hidden from screen readers", async () => {
    await render(<AccordionItem title="Hours" id="hours" />);
    expect(summary("hours").querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("server HTML", () => {
  test("opens and closes before React starts, one at a time, and React keeps what is open", async () => {
    const report = vi.spyOn(console, "error");
    const app = <Three oneAtATime />;
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(app);
    await userEvent.click(summary("hours"));
    await userEvent.click(summary("tickets"));
    expect(isOpen("hours", "tickets", "access")).toEqual([false, true, false]);

    const fromServer = item("tickets");
    const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
    await wait();
    expect(item("tickets")).toBe(fromServer);
    expect(isOpen("hours", "tickets", "access")).toEqual([false, true, false]);
    expect(report).not.toHaveBeenCalled();
    await userEvent.click(summary("access"));
    expect(isOpen("hours", "tickets", "access")).toEqual([false, false, true]);
    report.mockRestore();
    root.unmount();
    container.remove();
  });
});

describe("look", () => {
  test("the whole row is at least 44px high and opens it", async () => {
    await render(<Three />);
    const row = summary("hours").getBoundingClientRect();
    expect(row.height).toBeGreaterThanOrEqual(44);
    expect(row.width).toBe(item("hours").getBoundingClientRect().width);
    await userEvent.click(summary("hours"), { position: { x: row.width / 2, y: row.height - 2 } });
    expect(isOpen("hours")).toEqual([true]);
  });

  test("the row is 44px high in the Bevy theme too", async () => {
    await render(
      <div data-np-theme="bevy">
        <Three />
      </div>,
    );
    expect(summary("hours").getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  });

  test("the browser's own marker is gone", async () => {
    await render(<Three />);
    expect(getComputedStyle(summary("hours")).listStyleType).toBe("none");
    expect(getComputedStyle(summary("hours")).display).toBe("flex");
    expect(title("hours").getBoundingClientRect().left).toBe(summary("hours").getBoundingClientRect().left);
  });

  test("the arrow turns, and a mouse on an open part underlines its title", async () => {
    await render(<Three />);
    const arrow = getComputedStyle(summary("hours").querySelector("svg") as Element);
    expect(arrow.scale).toBe("none");
    await userEvent.click(summary("hours"));
    await expect.poll(() => arrow.scale).toBe("1 -1");
    await userEvent.hover(summary("hours"));
    expect(getComputedStyle(title("hours")).textDecorationLine).toBe("underline");
    await userEvent.hover(summary("access"));
    expect(getComputedStyle(title("hours")).textDecorationLine).toBe("none");
  });

  test.each(["page", "block"])("focus has a 3px outline with a 3px gap on a %s", async (place) => {
    await render(
      <div data-np-block={place === "block" ? "blue" : undefined}>
        <Three />
      </div>,
    );
    await pressTab();
    expect(getComputedStyle(summary("hours"))).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "3px",
      outlineColor: place === "block" ? "rgb(23, 23, 23)" : "rgb(27, 79, 216)",
    });
  });

  test("nothing sticks out on a narrow phone with large text", async () => {
    const word = "Donaudampfschifffahrtsgesellschaftskapitän";
    await render(
      <div
        data-testid="phone"
        style={{ width: 288, "--np-text-large": "3rem", "--np-text-reading": "2.5rem" } as object}
      >
        <AccordionItem title={word} open>
          {word}
        </AccordionItem>
      </div>,
    );
    expect(page.getByTestId("phone").element().scrollWidth).toBeLessThanOrEqual(288);
  });
});
