import { useState } from "react";
import { describe, expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Button } from "../button/index.ts";
import { Notice, type NoticeProps } from "./index.ts";

const ink = "rgb(23, 23, 23)";
const lineOf = (element: Element) => getComputedStyle(element).borderTopColor;
const iconOf = (element: Element) => getComputedStyle(element.querySelector("svg")!).color;

function Saving({ words = "Your story is saved.", ...props }: NoticeProps & { words?: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Button onClick={() => setDone(true)}>Save</Button>
      <Notice {...props}>{done && words}</Notice>
      <p>After</p>
    </div>
  );
}

describe("what a screen reader is told", () => {
  test("an error is an alert, success is a status, and a note is part of the page", async () => {
    await render(
      <>
        <Notice data-testid="note">Closed today</Notice>
        <Notice variant="success">Saved</Notice>
        <Notice variant="error">Not sent</Notice>
      </>,
    );
    expect(page.getByTestId("note").element()).not.toHaveAttribute("role");
    await expect.element(page.getByRole("status")).toHaveTextContent("Success: Saved");
    await expect.element(page.getByRole("alert")).toHaveTextContent("Error: Not sent");
  });

  test("the role can be replaced", async () => {
    await render(
      <Notice variant="error" role="group" aria-label="Problems">
        Not sent
      </Notice>,
    );
    await expect.element(page.getByRole("group", { name: "Problems" })).toBeVisible();
    expect(page.getByRole("alert").elements()).toHaveLength(0);
  });

  test("the words in place of the icon can be replaced, and are not shown", async () => {
    await render(
      <Notice variant="error" iconText="Fehler:">
        Nicht gesendet
      </Notice>,
    );
    await expect.element(page.getByRole("alert")).toHaveTextContent("Fehler: Nicht gesendet");
    expect(page.getByText("Fehler:").element().getBoundingClientRect().width).toBe(1);
    expect(page.getByRole("alert").element().querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("a notice that waits for its words", () => {
  test("fills the element that was already there", async () => {
    await render(<Saving variant="success" />);
    const waiting = page.getByRole("status").element();
    expect(waiting).toHaveTextContent("");
    expect(waiting.querySelector("svg")).toBeNull();

    await page.getByRole("button").click();
    await expect.element(page.getByRole("status")).toHaveTextContent("Success: Your story is saved.");
    expect(page.getByRole("status").element()).toBe(waiting);
  });

  test("takes no space until then", async () => {
    await render(<Saving variant="error" words="Not sent" />);
    const gap = () =>
      page.getByText("After").element().getBoundingClientRect().top -
      page.getByRole("button").element().getBoundingClientRect().bottom;
    const margin = Number.parseFloat(getComputedStyle(page.getByText("After").element()).marginTop);
    expect(gap()).toBeCloseTo(16 + margin, 0);
    await page.getByRole("button").click();
    await expect.poll(gap).toBeGreaterThan(60);
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(192, 31, 31)"],
    ["default", "dark", "rgb(255, 125, 110)"],
    ["bevy", "light", "rgb(26, 26, 28)"],
    ["bevy", "dark", "rgb(241, 241, 243)"],
  ])("the line and icon of an error in the %s theme, %s", async (theme, scheme, color) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Notice variant="error">Not sent</Notice>
      </div>,
    );
    const notice = page.getByRole("alert").element();
    expect(lineOf(notice)).toBe(color);
    expect(iconOf(notice)).toBe(color);
  });

  test("the words of an error are ink, never red", async () => {
    await render(<Notice variant="error">Not sent</Notice>);
    expect(getComputedStyle(page.getByText("Not sent").element()).color).toBe(ink);
  });

  test("on a block an error is ink, also in dark", async () => {
    await render(
      <div data-np-scheme="dark">
        <div data-np-block="orange">
          <Notice variant="error">Not sent</Notice>
        </div>
      </div>,
    );
    const notice = page.getByRole("alert").element();
    expect(lineOf(notice)).toBe(ink);
    expect(iconOf(notice)).toBe(ink);
  });

  test("small has no fill, line or padding", async () => {
    await render(
      <Notice variant="error" size="small">
        Not sent
      </Notice>,
    );
    expect(getComputedStyle(page.getByRole("alert").element())).toMatchObject({
      backgroundColor: "rgba(0, 0, 0, 0)",
      borderTopWidth: "0px",
      paddingLeft: "0px",
    });
  });

  test("long words break in a narrow space, also when text is twice as large", async () => {
    document.documentElement.style.fontSize = "200%";
    await render(
      <div style={{ width: 288 }}>
        <Notice variant="error">Donaudampfschifffahrtsgesellschaftskapitän is not a topic we know</Notice>
      </div>,
    );
    const notice = page.getByRole("alert").element();
    expect(notice.getBoundingClientRect().width).toBeLessThanOrEqual(288);
    expect(notice.scrollWidth).toBeLessThanOrEqual(notice.clientWidth);
    document.documentElement.style.fontSize = "";
  });
});
