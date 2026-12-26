import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { ArticleText } from "./index.ts";

test("the break still shows in high contrast mode", async () => {
  await render(
    <ArticleText>
      <p>One</p>
      <hr />
      <p>Two</p>
    </ArticleText>,
  );
  const mark = page.getByRole("separator").element();
  const paper = getComputedStyle(document.body).backgroundColor;
  for (const style of [getComputedStyle(mark), getComputedStyle(mark, "::before")]) {
    expect(style.borderInlineStartWidth).toBe("6px");
    expect(style.borderInlineStartColor).not.toBe(paper);
  }
});
