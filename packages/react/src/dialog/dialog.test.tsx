import { StrictMode, useRef, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Button } from "../button/index.ts";
import { Field } from "../field/index.ts";
import { TextArea } from "../text-area/index.ts";
import { TextInput } from "../text-input/index.ts";
import LongContent from "./examples/long-content.tsx";
import Question from "./examples/question.tsx";
import WithForm from "./examples/with-form.tsx";
import { Dialog, DialogActions, type DialogProps } from "./index.ts";

const button = (name: string) => page.getByRole("button", { name, exact: true });
const dialog = (name = "Share") => page.getByRole("dialog", { name });
const element = () => document.querySelector("dialog")!;
const rectOf = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const settle = () => Promise.all(document.getAnimations().map(({ finished }) => finished));
const clickOutside = () => userEvent.click(document.documentElement, { position: { x: 4, y: 4 }, force: true });

afterEach(async () => {
  document.documentElement.style.fontSize = "";
  await page.viewport(414, 896);
});

function Controlled({ onClose, children = "Copy the link.", ...props }: Partial<DialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <Dialog
        title="Share"
        {...props}
        open={open}
        onClose={(event) => {
          setOpen(false);
          onClose?.(event);
        }}
      >
        {children}
        <Button onClick={() => setOpen(false)}>Done</Button>
      </Dialog>
    </>
  );
}

function WithRef({ children = "Copy the link.", ...props }: Partial<DialogProps>) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button onClick={() => ref.current?.showModal()}>Open</Button>
      <Dialog title="Share" {...props} ref={ref}>
        {children}
        <Button onClick={() => ref.current?.close()}>Done</Button>
      </Dialog>
    </>
  );
}

function MadeByTheClick({ onClose, ...props }: Partial<DialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      {open && (
        <Dialog
          title="Share"
          {...props}
          open
          onClose={(event) => {
            setOpen(false);
            onClose?.(event);
          }}
        >
          <Button onClick={() => setOpen(false)}>Done</Button>
        </Dialog>
      )}
    </>
  );
}

function Sent() {
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open</Button>
      <input aria-label="Next" ref={input} />
      <Dialog
        title="Share"
        open={open}
        onClose={() => {
          setOpen(false);
          input.current?.focus();
        }}
      />
    </>
  );
}

function Two({ inside, onClose }: { inside: boolean; onClose: () => void }) {
  const first = useRef<HTMLDialogElement>(null);
  const second = useRef<HTMLDialogElement>(null);
  const top = <Dialog ref={second} title="Second" closeText="Close second" />;
  return (
    <>
      <Button onClick={() => first.current?.showModal()}>Open</Button>
      <Dialog ref={first} title="First" onClose={onClose} onCancel={onClose}>
        <Button onClick={() => second.current?.showModal()}>More</Button>
        {inside && top}
      </Dialog>
      {!inside && top}
    </>
  );
}

const ways = [
  ["your own state", Controlled],
  ["a ref", WithRef],
] as const;

const openers = {
  mouse: () => button("Open").click(),
  keyboard: async () => {
    (button("Open").element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
  },
};

const closers = {
  Escape: () => userEvent.keyboard("{Escape}"),
  "the close button": () => button("Close").click(),
  "a click outside": clickOutside,
  "a button of your own": () => button("Done").click(),
};

describe.each(ways)("with %s", (_, Example) => {
  test.each(["mouse", "keyboard"] as const)("opened by %s, it starts on its title", async (opener) => {
    await render(<Example />);
    await expect.element(dialog()).not.toBeInTheDocument();
    await openers[opener]();
    await expect.element(dialog()).toBeVisible();
    expect(element().matches(":modal")).toBe(true);
    const title = page.getByRole("heading", { level: 2, name: "Share" });
    await expect.element(title).toHaveFocus();
    expect(getComputedStyle(title.element()).outlineStyle).toBe("none");
  });

  describe.each(Object.entries(closers))("%s closes it", (_, close) => {
    test.each(["mouse", "keyboard"] as const)("once, and focus goes back after the %s", async (opener) => {
      const onClose = vi.fn();
      await render(<Example onClose={onClose} />);
      for (const times of [1, 2]) {
        await openers[opener]();
        await expect.element(dialog()).toBeVisible();
        await close();
        await expect.element(dialog()).not.toBeInTheDocument();
        await expect.element(button("Open")).toHaveFocus();
        await wait(30);
        expect(onClose).toHaveBeenCalledTimes(times);
      }
    });
  });
});

describe("closing", () => {
  test("onCancel can refuse it", async () => {
    const onCancel = vi.fn((event: React.SyntheticEvent) => event.preventDefault());
    const onClose = vi.fn();
    await render(<Controlled onCancel={onCancel} onClose={onClose} />);
    await openers.mouse();
    await button("Close").click();
    await clickOutside();
    await userEvent.keyboard("{Escape}");
    expect(onCancel).toHaveBeenCalledTimes(3);
    await expect.element(dialog()).toBeVisible();
    await button("Done").click();
    await expect.poll(() => onClose).toHaveBeenCalledTimes(1);
  });

  test("a click outside can be turned off", async () => {
    await render(<Controlled closedby="closerequest" />);
    await openers.mouse();
    await clickOutside();
    await wait(50);
    await expect.element(dialog()).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(dialog()).not.toBeInTheDocument();
  });

  test("the close button also works when nothing else may close it", async () => {
    await render(<Controlled closedby="none" />);
    await openers.mouse();
    await userEvent.keyboard("{Escape}");
    await expect.element(dialog()).toBeVisible();
    await button("Close").click();
    await expect.element(dialog()).not.toBeInTheDocument();
  });

  test("a form can close it with method=dialog", async () => {
    await render(
      <WithRef>
        <form method="dialog">
          <button type="submit" value="yes">
            Yes
          </button>
        </form>
      </WithRef>,
    );
    await openers.mouse();
    await button("Yes").click();
    await expect.element(dialog()).not.toBeInTheDocument();
    expect(element().returnValue).toBe("yes");
  });

  test("a cancelled file choice inside does not count as closing", async () => {
    const onCancel = vi.fn();
    await render(
      <Controlled onCancel={onCancel}>
        <input type="file" aria-label="Picture" />
      </Controlled>,
    );
    await openers.mouse();
    page
      .getByLabelText("Picture")
      .element()
      .dispatchEvent(new Event("cancel", { bubbles: true }));
    expect(onCancel).not.toHaveBeenCalled();
    await expect.element(dialog()).toBeVisible();
  });
});

describe("a click outside", () => {
  const selectAndLetGoOutside = () =>
    userEvent.dragAndDrop(page.getByText("Copy the link."), document.documentElement, {
      sourcePosition: { x: 20, y: 8 },
      targetPosition: { x: 4, y: 4 },
      force: true,
    });

  test("does not count when it started inside, such as selecting text", async () => {
    await render(<Controlled>{<p>Copy the link.</p>}</Controlled>);
    await openers.mouse();
    await selectAndLetGoOutside();
    await wait(50);
    await expect.element(dialog()).toBeVisible();
  });

  describe("in a browser without closedby and requestClose", () => {
    const { prototype } = HTMLDialogElement;
    const closedBy = Object.getOwnPropertyDescriptor(prototype, "closedBy")!;
    const requestClose = Object.getOwnPropertyDescriptor(prototype, "requestClose")!;
    const openOld = async (props: Partial<DialogProps>) => {
      Reflect.deleteProperty(prototype, "closedBy");
      Reflect.deleteProperty(prototype, "requestClose");
      await render(
        <Controlled {...props}>
          <p>Copy the link.</p>
        </Controlled>,
      );
      element().removeAttribute("closedby");
      await openers.mouse();
    };
    afterEach(() => {
      Object.defineProperty(prototype, "closedBy", closedBy);
      Object.defineProperty(prototype, "requestClose", requestClose);
    });

    test("closes it, once", async () => {
      const [onCancel, onClose] = [vi.fn(), vi.fn()];
      await openOld({ onCancel, onClose });
      await clickOutside();
      await expect.element(dialog()).not.toBeInTheDocument();
      await wait(30);
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    test("does nothing when it started inside, or landed inside", async () => {
      await openOld({});
      await selectAndLetGoOutside();
      await page.getByText("Copy the link.").click();
      await userEvent.click(element(), { position: { x: 3, y: 3 } });
      await expect.element(dialog()).toBeVisible();
    });

    test("does nothing when it is turned off, and can be refused", async () => {
      const onCancel = vi.fn((event: React.SyntheticEvent) => event.preventDefault());
      await openOld({ closedby: "closerequest", onCancel });
      await clickOutside();
      expect(onCancel).not.toHaveBeenCalled();
      await button("Close").click();
      expect(onCancel).toHaveBeenCalledTimes(1);
      await expect.element(dialog()).toBeVisible();
    });
  });
});

describe("coming and going", () => {
  test("open from the start, also in strict mode", async () => {
    const onClose = vi.fn();
    await render(
      <StrictMode>
        <Dialog title="Share" open onClose={onClose} />
      </StrictMode>,
    );
    await wait(50);
    await expect.element(dialog()).toBeVisible();
    await expect.element(page.getByRole("heading")).toHaveFocus();
    expect(onClose).not.toHaveBeenCalled();
  });

  test.each(["mouse", "keyboard"] as const)("made by the click of a %s, focus still goes back", async (opener) => {
    const onClose = vi.fn();
    await render(<MadeByTheClick onClose={onClose} />);
    await openers[opener]();
    await expect.element(dialog()).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect.element(button("Open")).toHaveFocus();
    expect(onClose).toHaveBeenCalledTimes(1);

    await openers[opener]();
    await button("Done").click();
    await expect.element(dialog()).not.toBeInTheDocument();
    await expect.element(button("Open")).toHaveFocus();
    expect(getComputedStyle(document.documentElement).overflowY).toBe("visible");
  });

  test("focus goes back when the click also moved focus to something around the button", async () => {
    await render(
      // biome-ignore lint/a11y/noNoninteractiveTabindex: like the panel of Tabs
      <div tabIndex={0}>
        <WithRef />
      </div>,
    );
    await openers.mouse();
    await userEvent.keyboard("{Escape}");
    await expect.element(button("Open")).toHaveFocus();
  });

  test("a site can move focus somewhere else after closing", async () => {
    await render(<Sent />);
    await openers.mouse();
    await userEvent.keyboard("{Escape}");
    await wait(50);
    await expect.element(page.getByLabelText("Next")).toHaveFocus();
  });
});

describe("a second dialog on top", () => {
  const closeSecond = { Escape: closers.Escape, outside: clickOutside, button: () => button("Close second").click() };

  test.each([true, false])("closes alone, and focus goes back into the first (inside it: %s)", async (inside) => {
    const onClose = vi.fn();
    await render(<Two inside={inside} onClose={onClose} />);
    await openers.mouse();
    for (const close of Object.values(closeSecond)) {
      await button("More").click();
      await expect.element(dialog("Second")).toBeVisible();
      await close();
      await expect.element(dialog("Second")).not.toBeInTheDocument();
      await expect.element(button("More")).toHaveFocus();
      await wait(30);
      expect(onClose).not.toHaveBeenCalled();
      expect(getComputedStyle(document.documentElement).overflowY).toBe("hidden");
    }
    await userEvent.keyboard("{Escape}");
    await expect.element(button("Open")).toHaveFocus();
  });
});

test("Tab stays inside", async () => {
  await render(
    <>
      <Controlled />
      <Button>Behind</Button>
    </>,
  );
  await openers.keyboard();
  const seen = new Set<string>();
  for (let step = 0; step < 6; step++) {
    await pressTab();
    const { activeElement } = document;
    if (activeElement && activeElement !== document.body) {
      expect(element().contains(activeElement)).toBe(true);
      seen.add(activeElement.textContent);
    }
  }
  expect([...seen]).toEqual(expect.arrayContaining(["Close", "Done"]));
});

describe("a form inside", () => {
  test("Enter sends everything that was filled in", async () => {
    const send = vi.fn();
    await render(
      <Controlled>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(Object.fromEntries(new FormData(event.currentTarget)));
          }}
        >
          <Field label="Name">
            <TextInput name="name" />
          </Field>
          <Field label="Letter">
            <TextArea name="letter" />
          </Field>
          <DialogActions>
            <Button variant="main" type="submit" name="as" value="letter">
              Send
            </Button>
          </DialogActions>
        </form>
      </Controlled>,
    );
    await openers.mouse();
    await page.getByLabelText("Letter").fill("Dear editor");
    await page.getByLabelText("Name").fill("Ines");
    await userEvent.keyboard("{Enter}");
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith({ name: "Ines", letter: "Dear editor" });
  });

  test("a mistake shows, and typed words are still there after closing by accident", async () => {
    await render(<WithForm />);
    await button("Write to the editor").click();
    await page.getByLabelText("Your name").fill("Ines");
    await button("Send").click();
    const letter = page.getByRole("textbox", { name: "Your letter" });
    await expect.element(letter).toHaveFocus();
    await expect.element(letter).toHaveAccessibleDescription("Write your letter first. Up to 200 words.");

    await clickOutside();
    await expect.element(dialog("Write to the editor")).not.toBeInTheDocument();
    await button("Write to the editor").click();
    await expect.element(page.getByLabelText("Your name")).toHaveValue("Ines");
    await letter.fill("Dear editor");
    await button("Send").click();
    await expect.element(dialog("Write to the editor")).not.toBeInTheDocument();
    await expect.element(button("Write to the editor")).toHaveFocus();
  });
});

describe("words and roles", () => {
  test("the words of the close button can be replaced", async () => {
    await render(<Dialog title="Horaires" closeText="Fermer" open />);
    await expect.element(button("Fermer")).toHaveAttribute("title", "Fermer");
    await expect.element(page.getByRole("button", { name: "Close" })).not.toBeInTheDocument();
  });

  test("a question reads out its title and its text", async () => {
    await render(<Question />);
    await button("Delete draft").click();
    const question = page.getByRole("alertdialog", { name: "Delete this draft?" });
    await expect.element(question).toHaveAccessibleDescription(/1,200 words/);
  });
});

describe("long content", () => {
  test("on a small phone it scrolls between the title and the buttons", async () => {
    await page.viewport(320, 568);
    await render(<LongContent />);
    await button("Read the rules").click();
    await settle();
    const box = rectOf("dialog");
    expect(box).toMatchObject({ left: 16, right: 304, top: 16, bottom: 552 });

    for (const place of [0, 200, 9999]) {
      element().scrollTop = place;
      await wait(50);
      expect(rectOf(".np-dialog-top").top).toBeCloseTo(16, 0);
      expect(rectOf(".np-dialog-actions").bottom).toBeCloseTo(552, 0);
      for (const name of ["Close", "Start writing"]) {
        const { x, y, width, height } = button(name).element().getBoundingClientRect();
        const onTop = document.elementFromPoint(x + width / 2, y + height / 2);
        expect(button(name).element().contains(onTop)).toBe(true);
      }
    }
    expect(element().scrollTop).toBeGreaterThan(200);
    const words = page.getByText(/Two of us read every story/).element();
    expect(words.getBoundingClientRect().bottom).toBeLessThanOrEqual(rectOf(".np-dialog-actions").top);
  });

  // Keys do not scroll inside the test frame of WebKit. They do on a page.
  test.skipIf(server.browser === "webkit")("the keyboard scrolls it", async () => {
    await page.viewport(320, 568);
    await render(<LongContent />);
    await button("Read the rules").click();
    await userEvent.keyboard("{PageDown}");
    await expect.poll(() => element().scrollTop).toBeGreaterThan(0);
  });

  test("a field in focus, with its outline, is never under the title or the buttons", async () => {
    await page.viewport(320, 568);
    const names = Array.from({ length: 12 }, (_, index) => `Field ${index + 1}`);
    await render(
      <Dialog title="A long form with a long name" open>
        <form>
          {names.map((name) => (
            <Field key={name} label={name}>
              <TextInput />
            </Field>
          ))}
          <DialogActions>
            <Button>Send</Button>
          </DialogActions>
        </form>
      </Dialog>,
    );
    // WebKit leaves a field where it is when at least a part of it shows.
    const [hidden, outline] = server.browser === "webkit" ? [43, 0] : [0, 6];
    for (const name of [...names, ...names.toReversed()]) {
      (page.getByLabelText(name, { exact: true }).element() as HTMLElement).focus();
      await wait(20);
      const { top, bottom } = document.activeElement!.getBoundingClientRect();
      expect(top + hidden, name).toBeGreaterThanOrEqual(rectOf(".np-dialog-top").bottom + outline);
      expect(bottom - hidden, name).toBeLessThanOrEqual(rectOf(".np-dialog-actions").top - outline);
    }
  });

  test("in a very short window everything scrolls", async () => {
    await page.viewport(720, 400);
    await render(<LongContent />);
    await button("Read the rules").click();
    element().scrollTop = 200;
    await expect.poll(() => rectOf(".np-dialog-top").top).toBeLessThan(-150);
    expect(rectOf(".np-dialog-actions").top).toBeGreaterThan(400);
  });

  test("long words wrap on a narrow phone with text twice as large", async () => {
    document.documentElement.style.fontSize = "200%";
    await page.viewport(320, 568);
    await render(
      <Dialog title="Donaudampfschifffahrtsgesellschaft" open>
        <p>Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz</p>
        <DialogActions>
          <Button variant="main">Donaudampfschifffahrtskapitän</Button>
        </DialogActions>
      </Dialog>,
    );
    expect(element().scrollWidth).toBeLessThanOrEqual(element().clientWidth);
    const { left, right } = button("Close").element().getBoundingClientRect();
    expect(left).toBeGreaterThan(0);
    expect(right).toBeLessThanOrEqual(320);
  });
});

describe("the page behind", () => {
  const tall = <div style={{ height: 3000 }} />;

  test("does not scroll, and stays where it was", async () => {
    await render(
      <>
        <div style={{ height: 600 }} />
        <WithRef />
        {tall}
      </>,
    );
    scrollTo(0, 400);
    await openers.mouse();
    await wait(100);
    const before = scrollY;
    expect(before).toBeGreaterThan(0);
    await userEvent.wheel(document.documentElement, { delta: { y: 600 } });
    await wait(200);
    expect(scrollY).toBe(before);

    await userEvent.keyboard("{Escape}");
    await expect.element(button("Open")).toHaveFocus();
    expect(scrollY).toBe(before);
    await userEvent.wheel(document.documentElement, { delta: { y: 600 } });
    await expect.poll(() => scrollY).toBeGreaterThan(before);
    scrollTo(0, 0);
  });

  test("keeps its width when its scrollbar goes away", async () => {
    await render(
      <>
        <WithRef />
        {tall}
      </>,
    );
    const { clientWidth } = document.documentElement;
    await openers.mouse();
    expect(document.documentElement.clientWidth).toBe(clientWidth);
    expect(element().hasAttribute("data-np-scrollbar")).toBe(innerWidth > clientWidth);
  });
});

describe("look", () => {
  const colours = () => {
    const { backgroundColor, color } = getComputedStyle(element());
    return [backgroundColor, color, getComputedStyle(button("Done").element()).backgroundColor];
  };
  const light = ["rgb(255, 255, 255)", "rgb(23, 23, 23)", "rgb(236, 235, 231)"];
  const dark = ["rgb(18, 18, 18)", "rgb(242, 241, 238)", "rgb(34, 34, 33)"];

  test.each([
    ["default", "light", light],
    ["default", "dark", dark],
    ["bevy", "light", ["rgb(255, 255, 255)", "rgb(26, 26, 28)", "rgb(255, 255, 255)"]],
    ["bevy", "dark", ["rgb(20, 20, 22)", "rgb(241, 241, 243)", "rgb(20, 20, 22)"]],
  ])("%s theme, %s", async (theme, scheme, expected) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Controlled />
      </div>,
    );
    await openers.mouse();
    expect(colours()).toEqual(expected);
    expect(getComputedStyle(element())).toMatchObject({ boxShadow: "none", borderTopLeftRadius: "0px" });
    expect(getComputedStyle(element(), "::backdrop").backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
  });

  describe.each(ways)("on a block, with %s", (_, Example) => {
    test.each([
      ["light", light],
      ["dark", dark],
    ])("it has the colours of a %s page", async (scheme, expected) => {
      await render(
        <div data-np-scheme={scheme}>
          <div data-np-block="pink">
            <div data-np-block="blue">
              <Example />
            </div>
          </div>
        </div>,
      );
      await openers.mouse();
      expect(colours()).toEqual(expected);
    });
  });

  test("a block or a scheme of its own wins", async () => {
    const { rerender } = await render(
      <div data-np-scheme="dark" data-np-block="blue">
        <Controlled data-np-block="pink" />
      </div>,
    );
    await openers.mouse();
    expect(colours()).toEqual(["rgb(246, 179, 196)", "rgb(23, 23, 23)", "rgb(255, 255, 255)"]);
    expect(getComputedStyle(document.querySelector(".np-dialog-top")!).backgroundColor).toBe("rgb(246, 179, 196)");
    await rerender(
      <div data-np-block="blue">
        <Controlled key="own scheme" data-np-scheme="dark" />
      </div>,
    );
    await openers.mouse();
    expect(colours()).toEqual(dark);
  });

  test("it rises a little as it opens, once, and ends without a trace", async () => {
    const { rerender } = await render(<Dialog title="Share" open />);
    const names = () => document.getAnimations().map((animation) => (animation as CSSAnimation).animationName);
    expect(names()).toContain("np-dialog-open");
    await settle();
    expect(getComputedStyle(element())).toMatchObject({ opacity: "1", translate: "none" });
    await rerender(<Dialog title="Share this story" open />);
    expect(names()).toEqual([]);
  });

  test("one variable sets the width, and a phone keeps its margins", async () => {
    await page.viewport(1000, 800);
    await render(<Dialog title="Share" open style={{ "--np-dialog-width": "25rem" } as object} />);
    expect(rectOf("dialog")).toMatchObject({ width: 400, left: 300 });
    await page.viewport(360, 800);
    await expect.poll(() => rectOf("dialog").width).toBe(328);
  });

  test("the close button is 44px, and its icon ends where the text ends", async () => {
    await page.viewport(1000, 800);
    await render(<Dialog title="Share" open />);
    const close = button("Close").element();
    expect(close.getBoundingClientRect()).toMatchObject({ width: 44, height: 44 });
    expect(close.querySelector("svg")!.getBoundingClientRect().right).toBeCloseTo(rectOf("dialog").right - 32, 0);
  });
});

test.each([false, true])("the server's HTML starts in the browser without a mismatch (open: %s)", async (open) => {
  const report = vi.spyOn(console, "error");
  const app = (
    <Dialog title="Share" open={open}>
      Copy the link.
    </Dialog>
  );
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  const fromServer = element();
  expect(fromServer.open).toBe(false);
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await expect.poll(() => element().open).toBe(open);
  await wait(50);
  expect(element()).toBe(fromServer);
  expect(report).not.toHaveBeenCalled();
  report.mockRestore();
  root.unmount();
  container.remove();
});

test("a button in the page's HTML can open it without your own code", async () => {
  await render(
    <>
      <button type="button" {...{ commandfor: "share", command: "show-modal" }}>
        Open
      </button>
      <Dialog id="share" title="Share" />
    </>,
  );
  await openers.mouse();
  await expect.element(dialog()).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(button("Open")).toHaveFocus();
});
