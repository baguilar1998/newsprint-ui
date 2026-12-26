import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { TextInput } from "./index.ts";

test("a phone keeps its own calendar, and ours stays away", async () => {
  await render(<TextInput type="date" aria-label="Opens on" defaultValue="2026-12-18" />);
  expect(matchMedia("(pointer: coarse)").matches).toBe(true);
  expect(page.getByRole("button").elements()).toHaveLength(0);
  const input = page.getByLabelText("Opens on").element();
  expect(input.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  expect(getComputedStyle(input, "::-webkit-calendar-picker-indicator").display).not.toBe("none");

  const tap = new MouseEvent("click", { bubbles: true, cancelable: true });
  input.dispatchEvent(tap);
  expect(tap.defaultPrevented).toBe(false);
  await userEvent.click(input);
  await userEvent.keyboard(" ");
  expect(document.querySelector(".np-calendar")).toBeEmptyDOMElement();
});
