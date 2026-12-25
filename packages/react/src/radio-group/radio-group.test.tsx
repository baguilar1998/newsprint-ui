import { useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Radio, RadioGroup, type RadioGroupProps } from "./index.ts";

const group = () => page.getByRole("radiogroup");
const radio = (name: string) => page.getByRole("radio", { name });
const input = (name: string) => radio(name).element() as HTMLInputElement;
const often = (props: Partial<RadioGroupProps> = {}) => (
  <RadioGroup label="How often?" name="often" {...props}>
    <Radio value="daily">Daily</Radio>
    <Radio value="weekly" hint="On Sundays">
      Weekly
    </Radio>
    <Radio value="monthly">Monthly</Radio>
  </RadioGroup>
);

function Mine() {
  const [value, setValue] = useState("daily");
  return often({ value, onValueChange: setValue, hint: `Now: ${value}` });
}

describe("what a screen reader gets", () => {
  test("the group has the question, the error, the hint and that it is required", async () => {
    await render(often({ hint: "You can stop at any time.", error: "Choose one", required: true }));
    await expect.element(group()).toHaveAccessibleName("How often?");
    await expect.element(group()).toHaveAccessibleDescription("Choose one You can stop at any time.");
    await expect.element(group()).toHaveAttribute("aria-required", "true");
    await expect.element(group()).toHaveAttribute("aria-invalid", "true");
    await expect.element(page.getByText("Required")).toBeVisible();
    await expect.element(page.getByRole("alert")).not.toBeInTheDocument();
  });

  test("each choice has its own words and hint", async () => {
    await render(often());
    await expect.element(radio("Weekly")).toHaveAccessibleDescription("On Sundays");
    await expect.element(radio("Daily")).not.toHaveAttribute("aria-describedby");
    await expect.element(group()).not.toHaveAttribute("aria-required");
    await expect.element(group()).not.toHaveAttribute("aria-invalid");
  });
});

describe("keyboard", () => {
  test("Tab enters once, at the chosen one, and arrow keys choose", async () => {
    const onValueChange = vi.fn();
    await render(
      <>
        {often({ defaultValue: "weekly", onValueChange })}
        <button type="button">Next</button>
      </>,
    );
    await pressTab();
    await expect.element(radio("Weekly")).toHaveFocus();
    expect(getComputedStyle(input("Weekly"))).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(radio("Monthly")).toHaveFocus();
    await expect.element(radio("Monthly")).toBeChecked();
    await expect.element(radio("Weekly")).not.toBeChecked();
    expect(onValueChange.mock.calls).toEqual([["monthly"]]);
    await pressTab();
    await expect.element(page.getByRole("button")).toHaveFocus();
  });

  test("Space chooses the first one when none is chosen", async () => {
    await render(often());
    await pressTab();
    await expect.element(radio("Daily")).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect.element(radio("Daily")).toBeChecked();
  });
});

describe("your own state", () => {
  test("holds the choice", async () => {
    await render(<Mine />);
    await expect.element(radio("Daily")).toBeChecked();
    await page.getByText("Monthly").click();
    await expect.element(radio("Monthly")).toBeChecked();
    await expect.element(page.getByText("Now: monthly")).toBeVisible();
  });

  test("can refuse a choice", async () => {
    await render(often({ value: "daily", onValueChange: () => {} }));
    await page.getByText("Weekly").click();
    await expect.element(radio("Daily")).toBeChecked();
    await expect.element(radio("Weekly")).not.toBeChecked();
  });
});

describe("in a form", () => {
  test("sends the choice, and a reset brings the start back", async () => {
    await render(<form aria-label="Letter">{often({ defaultValue: "weekly" })}</form>);
    const form = page.getByRole("form").element() as HTMLFormElement;
    const answer = () => new FormData(form).get("often");
    expect(answer()).toBe("weekly");
    await page.getByText("Daily").click();
    expect(answer()).toBe("daily");
    form.reset();
    expect(answer()).toBe("weekly");
  });

  test("the browser stops a form without a required choice", async () => {
    await render(often({ required: true }));
    expect(input("Daily").checkValidity()).toBe(false);
    await page.getByText("Weekly").click();
    expect(input("Daily").checkValidity()).toBe(true);
  });

  test("two groups without a name do not share a choice", async () => {
    await render(
      <>
        {often({ name: undefined, defaultValue: "daily", label: "Letters" })}
        {often({ name: undefined, defaultValue: "monthly", label: "Prints" })}
      </>,
    );
    await expect.element(page.getByRole("radiogroup", { name: "Letters" }).getByLabelText("Daily")).toBeChecked();
    await expect.element(page.getByRole("radiogroup", { name: "Prints" }).getByLabelText("Monthly")).toBeChecked();
  });
});

test("a disabled group cannot be changed", async () => {
  await render(often({ disabled: true, defaultValue: "daily" }));
  input("Weekly").closest("label")!.click();
  await expect.element(radio("Daily")).toBeChecked();
  await expect.element(radio("Weekly")).toBeDisabled();
});

test("is round, 44px high, filled when chosen and red when wrong", async () => {
  await render(often({ defaultValue: "weekly", error: "Choose one" }));
  const chosen = getComputedStyle(input("Weekly"));
  expect(chosen.borderTopLeftRadius).toBe("50%");
  expect(chosen.borderTopWidth).toBe("8px");
  expect(getComputedStyle(input("Daily"))).toMatchObject({
    borderTopWidth: "2px",
    borderTopColor: "rgb(192, 31, 31)",
  });
  for (const element of page.getByRole("radio").elements()) {
    expect(element.closest("label")!.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  }
});

test("grows with the reader's text size", async () => {
  document.documentElement.style.fontSize = "200%";
  try {
    await render(<div style={{ width: 288 }}>{often()}</div>);
    expect(input("Daily").getBoundingClientRect().width).toBeCloseTo(48, 0);
    expect(group().element().scrollWidth).toBeLessThanOrEqual(288);
  } finally {
    document.documentElement.style.fontSize = "";
  }
});

test("a choice made on the server stays chosen in the browser", async () => {
  const onError = vi.spyOn(console, "error").mockImplementation(() => {});
  const container = document.createElement("div");
  document.body.append(container);
  const app = often({ defaultValue: "weekly", name: undefined });
  container.innerHTML = renderToString(app);
  await expect.element(radio("Weekly")).toBeChecked();
  const root = hydrateRoot(container, app);
  await new Promise((resolve) => setTimeout(resolve, 50));
  await expect.element(radio("Weekly")).toBeChecked();
  await page.getByText("Daily").click();
  await expect.element(radio("Weekly")).not.toBeChecked();
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});
