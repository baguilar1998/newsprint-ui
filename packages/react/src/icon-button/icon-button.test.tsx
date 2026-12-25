import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { CloseIcon } from "../icons/index.ts";
import { IconButton, type IconButtonProps } from "./index.ts";

const button = () => page.getByRole("button");
const styleOf = () => getComputedStyle(button().element());
const lineOf = () => getComputedStyle(button().element(), "::after");
const boxOf = () => button().element().getBoundingClientRect();
const close = (props: Partial<IconButtonProps> = {}) => (
  <IconButton label="Close" {...props}>
    <CloseIcon />
  </IconButton>
);

describe("name", () => {
  test("is the label, and shows when the mouse rests on it", async () => {
    await render(close());
    await expect.element(button()).toHaveAccessibleName("Close");
    await expect.element(button()).toHaveAttribute("title", "Close");
  });

  test("the mouse text can be replaced or left out", async () => {
    const { rerender } = await render(close({ title: "Close (Escape)" }));
    await expect.element(button()).toHaveAttribute("title", "Close (Escape)");
    await expect.element(button()).toHaveAccessibleName("Close");
    await rerender(close({ title: undefined }));
    await expect.element(button()).not.toHaveAttribute("title");
  });
});

describe("keyboard", () => {
  test("Tab reaches it, focus is visible, and Enter and Space each click once", async () => {
    const onClick = vi.fn();
    await render(close({ onClick }));
    await pressTab();
    await expect.element(button()).toHaveFocus();
    expect(styleOf()).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineOffset: "3px" });
    await userEvent.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(1);
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  test("Tab skips it when it is disabled, and a click does nothing", async () => {
    const onClick = vi.fn();
    await render(
      <>
        {close({ disabled: true, onClick })}
        <a href="#next">Next</a>
      </>,
    );
    await pressTab();
    await expect.element(page.getByRole("link")).toHaveFocus();
    (button().element() as HTMLButtonElement).click();
    expect(onClick).not.toHaveBeenCalled();
  });
});

test("says when it is selected", async () => {
  await render(close({ "aria-pressed": true }));
  await expect.element(page.getByRole("button", { pressed: true })).toBeVisible();
  expect(styleOf().backgroundColor).toBe("rgb(23, 23, 23)");
});

test("without a fill, a line shows that it is selected", async () => {
  const { rerender } = await render(close({ variant: "text", "aria-pressed": false }));
  expect(lineOf().width).toBe("0px");
  await rerender(close({ variant: "text", "aria-pressed": true }));
  await expect.poll(() => Number.parseFloat(lineOf().width)).toBeGreaterThanOrEqual(44);
  expect(styleOf().backgroundColor).toBe("rgba(0, 0, 0, 0)");
});

test.each(["quiet", "main", "text"] as const)("%s draws a line on hover", async (variant) => {
  await render(close({ variant }));
  expect(lineOf().width).toBe("0px");
  await button().hover();
  await expect.poll(() => Number.parseFloat(lineOf().width)).toBeGreaterThanOrEqual(44);
});

test("shows no line while it is disabled", async () => {
  await render(close({ disabled: true }));
  await button().hover({ force: true });
  expect(lineOf().content).toBe("none");
});

describe("size", () => {
  test.each([
    ["default", "quiet"],
    ["default", "text"],
    ["bevy", "quiet"],
    ["bevy", "text"],
  ] as const)("is a square of 44px with its icon in the middle, %s theme, %s", async (theme, variant) => {
    await render(<div data-np-theme={theme}>{close({ variant })}</div>);
    const box = boxOf();
    const icon = button().element().querySelector("svg")!.getBoundingClientRect();
    expect([box.width, box.height, icon.width, icon.height]).toEqual([44, 44, 24, 24]);
    expect(icon.left - box.left).toBeCloseTo(box.right - icon.right, 1);
    expect(icon.top - box.top).toBeCloseTo(box.bottom - icon.bottom, 1);
  });

  test("grows with the reader's own text size", async () => {
    document.documentElement.style.fontSize = "200%";
    await render(close());
    expect(boxOf().width).toBe(88);
    expect(button().element().querySelector("svg")!.getBoundingClientRect().width).toBe(48);
    document.documentElement.style.fontSize = "";
  });

  test("a long name or little space does not change it", async () => {
    await render(
      <div style={{ display: "flex", width: 160 }}>
        <p>The first photobook was about seaweed</p>
        {close({ label: "Take The first photobook was about seaweed off your reading list ".repeat(3) })}
      </div>,
    );
    expect(boxOf().width).toBe(44);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  });
});
