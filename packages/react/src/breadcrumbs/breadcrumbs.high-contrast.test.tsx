import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Breadcrumbs } from "./index.ts";

test("the space around a link stays invisible in high contrast mode, and focus shows", async () => {
  await render(
    <Breadcrumbs current="Apples">
      <a href="#works">Works</a>
    </Breadcrumbs>,
  );
  const link = getComputedStyle(page.getByRole("link").element());
  const paper = document.body.appendChild(document.createElement("div"));
  paper.style.backgroundColor = "Canvas";
  expect(link.borderTopColor).toBe(getComputedStyle(paper).backgroundColor);
  paper.remove();
  expect(link.textDecorationLine).toBe("underline");
  await pressTab();
  expect(link.outlineStyle).toBe("solid");
});
