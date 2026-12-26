import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Pagination } from "./index.ts";

function colourOf(name: string) {
  const probe = document.body.appendChild(document.createElement("div"));
  probe.style.color = name;
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}

test("this page, focus and an arrow that leads nowhere show in high contrast mode", async () => {
  await render(<Pagination current={3} total={3} onPageChange={() => {}} />);
  const line = getComputedStyle(page.getByRole("button", { name: "Page 3" }).element().firstElementChild!, "::after");
  expect(line.borderBottomStyle).toBe("solid");
  expect(line.borderBottomColor).toBe(colourOf("ButtonText"));
  expect(getComputedStyle(page.getByRole("button", { name: "Next page" }).element()).color).toBe(colourOf("GrayText"));
  await pressTab();
  const previous = page.getByRole("button", { name: "Previous page" });
  await expect.element(previous).toHaveFocus();
  expect(getComputedStyle(previous.element()).outlineStyle).toBe("solid");
});
