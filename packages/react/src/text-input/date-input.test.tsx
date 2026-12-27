import { type ComponentProps, createRef, StrictMode, useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Dialog } from "../dialog/index.ts";
import { Field } from "../field/index.ts";
import OtherLanguage from "./examples/other-language.tsx";
import { TextInput, type TextInputProps } from "./index.ts";
import { setToday } from "./set-today.ts";

const button = (name = "Choose a date") => page.getByRole("button", { name });
const calendar = (name = "Choose a date") => page.getByRole("dialog", { name });
const month = () => page.getByRole("heading", { level: 2 });
const input = () => document.querySelector<HTMLInputElement>("input[type=date]")!;
/** Browsers do not agree on a comma after the weekday: WebKit on Linux leaves it out. */
const named = (day: string) => new RegExp(`^${day.replace(",", ",?")}$`);
const cell = (day: string) => page.getByRole("gridcell", { name: named(day) });
const days = () => [...document.querySelectorAll<HTMLElement>(".np-calendar-day")];
const focused = () => document.activeElement?.getAttribute("aria-label");
const rectOf = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const browsersOwnIsOpen = () => input().matches(":open");

beforeEach(async () => {
  await page.viewport(414, 896);
  setToday(2026, 11, 26);
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.style.fontSize = "";
});

function DateField(props: TextInputProps) {
  return (
    <div lang="en-GB">
      <TextInput type="date" aria-label="Opens on" defaultValue="2026-12-18" {...props} />
    </div>
  );
}

function BeforeChristmas() {
  const [value, setValue] = useState("2026-12-18");
  return (
    <DateField
      defaultValue={undefined}
      value={value}
      onChange={(event) => event.target.value < "2026-12-24" && setValue(event.target.value)}
    />
  );
}

async function openCalendar(props: TextInputProps = {}) {
  const screen = await render(<DateField {...props} />);
  await button().click();
  await expect.element(calendar()).toBeVisible();
  return screen;
}

describe("the field", () => {
  test("is the browser's own input, and takes its ref, class and style", async () => {
    const ref = createRef<HTMLInputElement>();
    await render(<DateField ref={ref} className="mine" style={{ maxWidth: 200 }} min="2026-12-04" name="opens" />);
    expect(ref.current).toBe(input());
    expect(input()).toHaveClass("np-input", "mine");
    expect(input()).toHaveAttribute("min", "2026-12-04");
    expect(input().getBoundingClientRect().width).toBe(200);
    expect(button().element().getBoundingClientRect().right).toBeCloseTo(input().getBoundingClientRect().right, 0);
  });

  test("the button is 44px, inside the box, and does not make it higher", async () => {
    await render(<DateField />);
    const { width, height, right, top, bottom } = button().element().getBoundingClientRect();
    const box = input().getBoundingClientRect();
    expect(width).toBe(44);
    expect(height).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeLessThanOrEqual(50);
    expect([right, top, bottom]).toEqual([box.right, box.top, box.bottom]);
  });

  test("Tab goes from the field to the button, which opens the calendar", async () => {
    await render(<DateField />);
    for (let presses = 0; presses < 6 && document.activeElement !== button().element(); presses++) await pressTab();
    await expect.element(button()).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect.element(cell("Friday, 18 December 2026")).toHaveFocus();
  });

  test.each([0.1, 0.5, 0.97])("a click in it, at %f of its width, does not open the browser's own", async (place) => {
    await render(<DateField readOnly={false} />);
    const { width, height } = input().getBoundingClientRect();
    await userEvent.click(input(), { position: { x: width * place, y: height / 2 }, force: true });
    await wait(200);
    expect(browsersOwnIsOpen()).toBe(false);
  });

  test.each([" ", "{F4}", "{Alt>}{ArrowDown}{/Alt}"])(
    "“%s” in the field opens our calendar only, and Escape goes back to the field",
    async (keys) => {
      await render(<DateField />);
      input().focus();
      await userEvent.keyboard(keys);
      await expect.element(cell("Friday, 18 December 2026")).toHaveFocus();
      expect(browsersOwnIsOpen()).toBe(false);
      await userEvent.keyboard("{Escape}");
      await expect.element(calendar()).not.toBeInTheDocument();
      expect(document.activeElement).toBe(input());
    },
  );

  test("typing still works", async () => {
    const onChange = vi.fn();
    await render(<DateField defaultValue="" onChange={(event) => onChange(event.target.value)} />);
    await page.getByLabelText("Opens on").fill("2027-01-02");
    expect(onChange).toHaveBeenLastCalledWith("2027-01-02");
    await button().click();
    await expect.element(cell("Saturday, 2 January 2027")).toHaveFocus();
  });

  test("read only has no button and opens nothing, and disabled has a button that does nothing", async () => {
    const onError = vi.fn((event: ErrorEvent) => event.preventDefault());
    window.addEventListener("error", onError);
    const { rerender } = await render(<DateField readOnly />);
    expect(page.getByRole("button").elements()).toHaveLength(0);
    await userEvent.click(input());
    await userEvent.keyboard(" ");
    expect(browsersOwnIsOpen()).toBe(false);
    window.removeEventListener("error", onError);
    expect(onError).not.toHaveBeenCalled();
    await rerender(<DateField disabled />);
    await expect.element(button()).toBeDisabled();
    await rerender(
      <fieldset disabled>
        <DateField />
      </fieldset>,
    );
    await expect.element(button()).toBeDisabled();
  });

  test("a fixed character stays in the same box", async () => {
    await render(<DateField before="from" />);
    expect(rectOf(".np-input").height).toBeLessThanOrEqual(50);
    await button().click();
    await cell("Saturday, 19 December 2026").click();
    expect(input().value).toBe("2026-12-19");
  });

  test("a field still names and describes the input", async () => {
    await render(
      <Field label="Opens on" hint="The first day." error="Choose a day." required>
        <TextInput type="date" />
      </Field>,
    );
    const field = page.elementLocator(input());
    await expect.element(field).toHaveAccessibleName("Opens on");
    await expect.element(field).toHaveAccessibleDescription("Choose a day. The first day.");
    await expect.element(field).toBeRequired();
    await expect.element(field).toBeInvalid();
  });
});

describe("opening and closing", () => {
  test("it is a named dialog with a grid, and starts on the chosen day", async () => {
    await openCalendar();
    await expect.element(calendar()).toHaveAttribute("aria-modal", "true");
    await expect.element(page.getByRole("grid", { name: "December 2026" })).toBeVisible();
    const names = page.getByRole("columnheader").elements();
    expect(names.map((name) => name.lastElementChild!.textContent)).toEqual([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]);
    await expect.element(cell("Friday, 18 December 2026")).toHaveFocus();
    await expect.element(cell("Friday, 18 December 2026")).toHaveAttribute("aria-selected", "true");
    await expect.element(cell("Saturday, 26 December 2026")).toHaveAttribute("aria-current", "date");
    expect(document.querySelectorAll("[aria-selected]")).toHaveLength(1);
    expect(days().filter((each) => each.tabIndex === 0)).toHaveLength(1);
    expect(days()).toHaveLength(31);
  });

  test.each([
    ["today", {}, "Saturday, 26 December 2026"],
    ["the closest day that can be chosen", { min: "2027-02-10" }, "Wednesday, 10 February 2027"],
  ])("without a date it starts on %s", async (_, props, name) => {
    await openCalendar({ defaultValue: "", ...props });
    await expect.element(cell(name)).toHaveFocus();
    expect(document.querySelector("[aria-selected]")).toBeNull();
  });

  test("Escape closes it, and focus goes back to the button", async () => {
    const onChange = vi.fn();
    await openCalendar({ onChange });
    await userEvent.keyboard("{ArrowRight}{Escape}");
    await expect.element(calendar()).not.toBeInTheDocument();
    await expect.element(button()).toHaveFocus();
    expect(input().value).toBe("2026-12-18");
    expect(onChange).not.toHaveBeenCalled();
  });

  test("a click outside or on the button closes it", async () => {
    await openCalendar();
    await userEvent.click(document.documentElement, { position: { x: 200, y: 800 }, force: true });
    await expect.element(calendar()).not.toBeInTheDocument();
    await button().click();
    await expect.element(calendar()).toBeVisible();
    await userEvent.click(button().element(), { force: true });
    await expect.element(calendar()).not.toBeInTheDocument();
  });

  test("in a dialog, Escape closes only the calendar, and nothing cuts it off", async () => {
    await page.viewport(414, 640);
    const onClose = vi.fn();
    await render(
      <Dialog title="Your visit" open onClose={onClose}>
        <DateField />
      </Dialog>,
    );
    await button().click();
    await expect.element(cell("Friday, 18 December 2026")).toHaveFocus();
    const last = days().at(-1)!;
    const { left, top } = last.getBoundingClientRect();
    expect(last.contains(document.elementFromPoint(left + 22, top + 22))).toBe(true);
    await userEvent.keyboard("{Escape}");
    await expect.element(calendar()).not.toBeInTheDocument();
    await expect.element(page.getByRole("dialog", { name: "Your visit" })).toBeVisible();
    await expect.element(button()).toHaveFocus();
    await button().click();
    await cell("Saturday, 19 December 2026").click();
    await expect.element(page.getByRole("dialog", { name: "Your visit" })).toBeVisible();
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    await expect.element(page.getByRole("dialog", { name: "Your visit" })).not.toBeInTheDocument();
  });

  test("Tab goes round inside, in both directions", async () => {
    await openCalendar();
    await userEvent.keyboard("{Tab}");
    await expect.element(button("Previous month")).toHaveFocus();
    await userEvent.keyboard("{Tab}");
    await expect.element(button("Next month")).toHaveFocus();
    await userEvent.keyboard("{Tab}");
    expect(focused()).toMatch(named("Friday, 18 December 2026"));
    await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
    await expect.element(button("Next month")).toHaveFocus();
  });
});

describe("the keyboard", () => {
  test.each([
    ["{ArrowRight}", "Saturday, 19 December 2026"],
    ["{ArrowLeft}", "Thursday, 17 December 2026"],
    ["{ArrowDown}", "Friday, 25 December 2026"],
    ["{ArrowDown}{ArrowDown}", "Friday, 1 January 2027"],
    ["{ArrowUp}", "Friday, 11 December 2026"],
    ["{Home}", "Monday, 14 December 2026"],
    ["{End}", "Sunday, 20 December 2026"],
    ["{PageDown}", "Monday, 18 January 2027"],
    ["{PageUp}", "Wednesday, 18 November 2026"],
    ["{Shift>}{PageDown}{/Shift}", "Saturday, 18 December 2027"],
    ["{Shift>}{PageUp}{/Shift}", "Thursday, 18 December 2025"],
  ])("%s goes to %s", async (keys, name) => {
    await openCalendar();
    await userEvent.keyboard(keys);
    expect(focused()).toMatch(named(name));
    expect(getComputedStyle(document.activeElement!)).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
    await expect.element(month()).toHaveTextContent(name.split(" ").slice(2).join(" "));
    await expect.element(month()).toHaveAttribute("aria-live", "polite");
  });

  test("from right to left, the arrows follow the page", async () => {
    await render(
      <div dir="rtl">
        <DateField />
      </div>,
    );
    await button().click();
    await userEvent.keyboard("{ArrowLeft}");
    expect(focused()).toMatch(named("Saturday, 19 December 2026"));
    const [before, after] = [cell("Friday, 18 December 2026"), cell("Saturday, 19 December 2026")].map(
      (each) => each.element().getBoundingClientRect().left,
    );
    expect(after).toBeLessThan(before!);
    expect(rectOf(".np-calendar").left).toBeCloseTo(input().getBoundingClientRect().left, 0);
  });

  test.each(["{Enter}", " "])("“%s” chooses, closes and goes back to the button", async (key) => {
    await openCalendar();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.keyboard(key);
    await expect.element(calendar()).not.toBeInTheDocument();
    await expect.element(button()).toHaveFocus();
    await wait(100);
    expect(calendar().elements()).toHaveLength(0);
    expect(input().value).toBe("2026-12-19");
  });

  test("shortcuts of the browser are left alone", async () => {
    await openCalendar();
    const event = new KeyboardEvent("keydown", { key: "ArrowLeft", altKey: true, bubbles: true, cancelable: true });
    document.activeElement!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(focused()).toMatch(named("Friday, 18 December 2026"));
  });
});

describe("the month buttons", () => {
  test("change the month, keep their focus, and do not change the height", async () => {
    await openCalendar({ defaultValue: "2027-01-31" });
    const { height, top } = rectOf(".np-calendar");
    await button("Next month").click();
    await expect.element(month()).toHaveTextContent("February 2027");
    expect(days().find((each) => each.tabIndex === 0)).toHaveAccessibleName(named("Sunday, 28 February 2027"));
    for (const name of ["March 2027", "April 2027", "May 2027"]) {
      await button("Next month").click();
      await expect.element(month()).toHaveTextContent(name);
      expect(rectOf(".np-calendar")).toMatchObject({ height, top });
    }
    await button("Previous month").click();
    await expect.element(month()).toHaveTextContent("April 2027");
    expect(input().value).toBe("2027-01-31");
  });

  test("stop at the months of min and max, without losing focus", async () => {
    await openCalendar({ min: "2026-12-04", max: "2027-01-20" });
    await expect.element(button("Previous month")).toHaveAttribute("aria-disabled", "true");
    await userEvent.keyboard("{Tab}{Tab}{Enter}");
    await expect.element(month()).toHaveTextContent("January 2027");
    await expect.element(button("Next month")).toHaveAttribute("aria-disabled", "true");
    await expect.element(button("Next month")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect.element(month()).toHaveTextContent("January 2027");
    await userEvent.keyboard("{Tab}{Shift>}{PageDown}{/Shift}");
    expect(focused()).toMatch(named("Sunday, 31 January 2027"));
  });
});

describe("days that cannot be chosen", () => {
  test("are marked with a line, can be reached, and do nothing", async () => {
    await openCalendar({ min: "2026-12-04", max: "2026-12-20", step: 2 });
    const names = days().filter((each) => !each.ariaDisabled);
    expect(names.map((each) => each.textContent)).toEqual(["4", "6", "8", "10", "12", "14", "16", "18", "20"]);
    await userEvent.keyboard("{ArrowLeft}{Enter}");
    expect(focused()).toMatch(named("Thursday, 17 December 2026"));
    const style = getComputedStyle(document.activeElement!);
    expect(style.textDecorationLine).toBe("line-through");
    expect(style.cursor).toBe("not-allowed");
    await userEvent.click(cell("Tuesday, 1 December 2026"), { force: true });
    await expect.element(calendar()).toBeVisible();
    expect(input().value).toBe("2026-12-18");
    expect(focused()).toMatch(named("Tuesday, 1 December 2026"));
  });
});

describe("choosing a day", () => {
  test("tells React once, and native listeners too", async () => {
    const onChange = vi.fn();
    const heard: string[] = [];
    await openCalendar({ onChange: (event) => onChange(event.target.value) });
    for (const type of ["input", "change"])
      document.body.addEventListener(type, () => heard.push(type), { once: true });
    await cell("Tuesday, 22 December 2026").click();
    expect(onChange.mock.calls).toEqual([["2026-12-22"]]);
    expect(heard).toEqual(["input", "change"]);
    await button().click();
    await cell("Tuesday, 22 December 2026").click();
    await expect.element(calendar()).not.toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test("works with your own state, also when it says no", async () => {
    await render(
      <StrictMode>
        <BeforeChristmas />
      </StrictMode>,
    );
    await button().click();
    await cell("Tuesday, 22 December 2026").click();
    expect(input().value).toBe("2026-12-22");
    await button().click();
    await cell("Thursday, 24 December 2026").click();
    await expect.element(calendar()).not.toBeInTheDocument();
    expect(input().value).toBe("2026-12-22");
    await button().click();
    await expect.element(cell("Tuesday, 22 December 2026")).toHaveAttribute("aria-selected", "true");
  });

  test("is sent with a form, never sends it, and a reset brings the first date back", async () => {
    const onSubmit = vi.fn((event) => event.preventDefault());
    await render(
      <form aria-label="Visit" onSubmit={onSubmit}>
        <DateField name="visit" />
      </form>,
    );
    const form = page.getByRole("form").element() as HTMLFormElement;
    await button().click();
    await userEvent.keyboard("{PageDown}{Enter}");
    expect([...new FormData(form)]).toEqual([["visit", "2027-01-18"]]);
    expect(onSubmit).not.toHaveBeenCalled();
    form.reset();
    expect(input().value).toBe("2026-12-18");
    await button().click();
    await expect.element(cell("Friday, 18 December 2026")).toHaveFocus();
  });
});

describe("languages", () => {
  test("the calendar speaks the language around it, and our words can be replaced", async () => {
    await render(<OtherLanguage />);
    await button("Choisir une date").click();
    await expect.element(calendar("Choisir une date")).toBeVisible();
    await expect.element(month()).toHaveTextContent("décembre 2026");
    await expect.element(cell("vendredi 18 décembre 2026")).toHaveFocus();
    await expect.element(button("Mois précédent")).toBeVisible();
    await expect.element(button("Mois suivant")).toHaveAttribute("title", "Mois suivant");
    expect(page.getByRole("columnheader").first().element().textContent).toContain("lundi");
  });

  test.each([
    ["en-US", "Sunday", "18"],
    ["en-GB", "Monday", "18"],
    ["ar-EG", "السبت", "١٨"],
    ["fa", "شنبه", "۱۸"],
    ["ja", "日曜日", "18"],
  ])("%s starts its week on %s", async (lang, first, eighteenth) => {
    await render(
      <div lang={lang}>
        <TextInput type="date" aria-label="Opens on" defaultValue="2026-12-18" />
      </div>,
    );
    await button().click();
    await expect.element(calendar()).toBeVisible();
    expect(page.getByRole("columnheader").first().element().lastElementChild!.textContent).toBe(first);
    expect(document.querySelector("[aria-selected]")!.textContent).toBe(eighteenth);
  });

  test.each(["", "en_US", "not a language"])("with lang “%s” it uses the browser's language", async (lang) => {
    await render(
      <div lang={lang}>
        <TextInput type="date" aria-label="Opens on" defaultValue="2026-12-18" />
      </div>,
    );
    await button().click();
    await expect.element(month()).toHaveTextContent("December 2026");
  });
});

describe("where it opens", () => {
  const place = (style: ComponentProps<"div">["style"]) =>
    render(
      <div style={{ boxSizing: "border-box", padding: 16, ...style }}>
        <DateField />
      </div>,
    );
  const box = () => input().getBoundingClientRect();

  test("under the field, at its end", async () => {
    await page.viewport(800, 896);
    await place({});
    await button().click();
    const { top, right, width } = rectOf(".np-calendar");
    expect(top - box().bottom).toBeCloseTo(8, 0);
    expect(right).toBeCloseTo(box().right, 0);
    expect(width).toBeCloseTo(334, 0);
    for (const { width, height } of days().map((each) => each.getBoundingClientRect())) {
      expect(width).toBeCloseTo(44, 0);
      expect(height).toBeGreaterThanOrEqual(44);
    }
  });

  test("above it when there is no room below", async () => {
    await place({ paddingTop: 700 });
    await button().click();
    expect(box().top - rectOf(".np-calendar").bottom).toBeCloseTo(8, 0);
  });

  test("at the start of a narrow field", async () => {
    await place({ width: 190 });
    await button().click();
    expect(rectOf(".np-calendar").left).toBeCloseTo(box().left, 0);
  });

  test("inside the window when there is no room above or below, also while the page scrolls", async () => {
    await page.viewport(414, 560);
    await place({ paddingTop: 260, height: 1600 });
    await button().click();
    for (const distance of [0, 40, 200]) {
      scrollTo(0, distance);
      await wait(50);
      expect(rectOf(".np-calendar").bottom).toBeLessThanOrEqual(560);
      expect(rectOf(".np-calendar").top).toBeGreaterThanOrEqual(0);
    }
    scrollTo(0, 0);
  });

  test("on a page 320px wide it is 288px, and every outline is inside it", async () => {
    await page.viewport(320, 640);
    await place({});
    await button().click();
    expect(rectOf(".np-calendar")).toMatchObject({ left: 16, right: 304 });
    const panel = document.querySelector(".np-calendar")!;
    expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    for (const each of [...days(), ...panel.querySelectorAll("button")]) {
      const { left, right, height } = each.getBoundingClientRect();
      expect(height).toBeGreaterThanOrEqual(44);
      expect(left - 6).toBeGreaterThanOrEqual(17);
      expect(right + 6).toBeLessThanOrEqual(303);
    }
  });

  test("with text twice as large, everything fits or scrolls", async () => {
    await page.viewport(320, 640);
    document.documentElement.style.fontSize = "200%";
    await place({});
    await button().click();
    const panel = document.querySelector(".np-calendar")!;
    expect(panel.scrollWidth).toBeLessThanOrEqual(panel.clientWidth);
    expect(panel.getBoundingClientRect().bottom).toBeLessThanOrEqual(640);
    expect(panel.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    for (const each of days()) {
      expect(each.firstElementChild!.getBoundingClientRect().width).toBeLessThanOrEqual(
        each.getBoundingClientRect().width,
      );
    }
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    const { top, bottom } = document.activeElement!.getBoundingClientRect();
    expect(top).toBeGreaterThanOrEqual(panel.getBoundingClientRect().top);
    expect(bottom).toBeLessThanOrEqual(panel.getBoundingClientRect().bottom);
  });
});

describe("look", () => {
  const numberOf = (name: string) => getComputedStyle(cell(name).element().firstElementChild!);

  test("the chosen day is filled, and hover and today have the same line", async () => {
    await openCalendar();
    expect(getComputedStyle(cell("Friday, 18 December 2026").element())).toMatchObject({
      backgroundColor: "rgb(23, 23, 23)",
      color: "rgb(255, 255, 255)",
    });
    const day = cell("Tuesday, 22 December 2026");
    expect(numberOf("Tuesday, 22 December 2026").textDecorationLine).toBe("none");
    await day.hover();
    const { textDecorationLine, textDecorationThickness, textUnderlineOffset } = numberOf("Saturday, 26 December 2026");
    expect([textDecorationLine, textDecorationThickness]).toEqual(["underline", "3px"]);
    expect(numberOf("Tuesday, 22 December 2026")).toMatchObject({
      textDecorationLine,
      textDecorationThickness,
      textUnderlineOffset,
      color: "rgb(23, 23, 23)",
    });
  });

  test.each([
    ["dark", undefined, "rgb(18, 18, 18)", "rgb(242, 241, 238)"],
    ["dark", "blue", "rgb(255, 255, 255)", "rgb(23, 23, 23)"],
  ])("on a %s page, on block %s, it has the colours of its field", async (scheme, block, paper, ink) => {
    await render(
      <div data-np-scheme={scheme}>
        <div data-np-block={block}>
          <DateField />
        </div>
      </div>,
    );
    await button().click();
    const panel = getComputedStyle(document.querySelector(".np-calendar")!);
    expect(panel).toMatchObject({ backgroundColor: paper, color: ink, boxShadow: "none", borderTopLeftRadius: "0px" });
    expect(panel.borderTopColor).toBe(getComputedStyle(input()).borderTopColor);
  });

  test("Firefox's own button is under ours, and the others hide theirs", async () => {
    await render(<DateField />);
    const cover = getComputedStyle(button().element(), "::before").backgroundColor;
    expect(cover).toBe(server.browser === "firefox" ? "rgb(255, 255, 255)" : "rgba(0, 0, 0, 0)");
  });
});

test("the server's HTML starts in the browser without a mismatch, and leaves nothing behind", async () => {
  const report = vi.spyOn(console, "error");
  const app = (
    <StrictMode>
      <DateField />
    </StrictMode>
  );
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  expect(container.querySelector(".np-calendar")!.innerHTML).toBe("");
  const fromServer = input();
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await wait(50);
  expect(input()).toBe(fromServer);
  await button().click();
  await expect.element(cell("Friday, 18 December 2026")).toHaveFocus();
  await userEvent.keyboard("{Escape}");
  await expect.poll(() => container.querySelector(".np-calendar")!.innerHTML).toBe("");
  await button().click();
  root.unmount();
  expect(container.innerHTML).toBe("");
  expect(report).not.toHaveBeenCalled();
  report.mockRestore();
  container.remove();
});
