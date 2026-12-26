import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { AccordionItem } from "./index.ts";

test("the line, the arrow and focus stay visible in high contrast mode", async () => {
  await render(<AccordionItem title="Tickets">Free on Sundays.</AccordionItem>);
  const styleOf = (selector: string) => getComputedStyle(document.querySelector(selector) as Element);
  const { backgroundColor } = getComputedStyle(document.documentElement);
  expect(styleOf("details").borderTopWidth).toBe("1px");
  expect(styleOf("details").borderTopColor).not.toBe(backgroundColor);
  expect(styleOf("summary svg").stroke).toBe(styleOf("summary").color);
  expect(styleOf("summary svg").stroke).not.toBe(backgroundColor);
  await pressTab();
  expect(styleOf("summary").outlineStyle).toBe("solid");
});
