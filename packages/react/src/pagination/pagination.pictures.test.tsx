import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Pagination } from "./index.ts";

const linkTo = (page: number) => `#page-${page}`;

function Pages({ padding = 8 }: { padding?: number }) {
  return (
    <div style={{ padding }}>
      <Pagination label="First" current={1} total={10} linkTo={linkTo} />
      <Pagination label="Middle" current={5} total={10} linkTo={linkTo} />
      <Pagination label="Last" current={3} total={3} onPageChange={() => {}} />
    </div>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 412 }}>
      <Pages />
      <div data-np-block={theme === "bevy" ? "gin" : "blue"}>
        <Pages />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`pagination-${theme}-${scheme}`);
});

test("on a small phone, also from right to left", async () => {
  await render(
    <div data-testid="picture" style={{ width: 320 }}>
      <Pages padding={16} />
      <div dir="rtl">
        <Pages padding={16} />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot("pagination-small-phone");
});

test("focus and hover", async () => {
  await render(
    <div data-testid="picture" style={{ width: 412, padding: 8 }}>
      <Pagination label="Number" current={2} total={10} linkTo={linkTo} />
      <Pagination label="Arrow" current={2} total={10} linkTo={linkTo} />
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await page.getByRole("navigation", { name: "Number" }).getByRole("link", { name: "Page 4" }).hover();
  await expect(page.getByTestId("picture")).toMatchScreenshot("pagination-focus-hover-number");
  await pressTab();
  await page.getByRole("navigation", { name: "Arrow" }).getByRole("link", { name: "Next page" }).hover();
  await expect(page.getByTestId("picture")).toMatchScreenshot("pagination-focus-hover-arrow");
});
