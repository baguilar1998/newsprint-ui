import { expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextInput } from "./index.ts";
import { setToday } from "./set-today.ts";

const styleOf = (name: string) => getComputedStyle(page.getByRole("textbox", { name }).element());

function systemColor(name: string) {
  const probe = document.body.appendChild(document.createElement("i"));
  probe.style.color = name;
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}

test("a disabled input uses the reader's colour for what is not available", async () => {
  await render(
    <>
      <TextInput aria-label="Open" />
      <TextInput aria-label="Closed" disabled value="berlin-blue" />
    </>,
  );
  const grey = systemColor("GrayText");
  expect(styleOf("Closed")).toMatchObject({ color: grey, borderTopColor: grey });
  expect(styleOf("Open").borderTopColor).not.toBe(grey);
});

test("focus shows on the input, and on the whole box around a fixed character", async () => {
  await render(
    <>
      <TextInput aria-label="Title" />
      <TextInput aria-label="Username" before="@" />
    </>,
  );
  await userEvent.tab();
  expect(styleOf("Title")).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
  await userEvent.tab();
  const box = getComputedStyle(page.getByRole("textbox", { name: "Username" }).element().parentElement as Element);
  expect(box).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", borderTopStyle: "solid" });
  expect(box.outlineColor).not.toBe(box.backgroundColor);
});

test("in the calendar, the chosen day, today and a day that cannot be chosen look different", async () => {
  setToday(2026, 11, 26);
  onTestFinished(() => void vi.unstubAllGlobals());
  await render(
    <TextInput type="date" aria-label="Opens on" defaultValue="2026-12-18" min="2026-12-04" max="2026-12-28" />,
  );
  await page.getByRole("button", { name: "Choose a date" }).click();
  await userEvent.keyboard("{ArrowDown}");
  const day = (number: string) =>
    [...document.querySelectorAll(".np-calendar-day")].find((each) => each.textContent === number)!;
  const [plain, chosen, off] = ["8", "18", "1"].map((number) => getComputedStyle(day(number)));
  expect(chosen).toMatchObject({ backgroundColor: systemColor("Highlight"), color: systemColor("HighlightText") });
  expect(plain?.color).not.toBe(systemColor("GrayText"));
  expect(off).toMatchObject({ color: systemColor("GrayText"), textDecorationLine: "line-through" });
  expect(getComputedStyle(day("26").firstElementChild!).textDecorationLine).toBe("underline");
  expect(getComputedStyle(day("25"))).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
  expect(getComputedStyle(document.querySelector(".np-calendar")!).borderTopStyle).toBe("solid");
});
