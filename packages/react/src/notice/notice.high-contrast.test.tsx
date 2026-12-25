import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Notice } from "./index.ts";

test("a notice has a visible edge in high contrast mode, and an empty or small one has none", async () => {
  await render(
    <>
      <Notice data-testid="note">Closed today</Notice>
      <Notice data-testid="empty" variant="success" />
      <Notice data-testid="small" size="small">
        Opens in January
      </Notice>
    </>,
  );
  const styleOf = (id: string) => getComputedStyle(page.getByTestId(id).element());
  expect(styleOf("note")).toMatchObject({ outlineStyle: "solid", outlineWidth: "1px" });
  expect(styleOf("note").outlineColor).not.toBe("rgba(0, 0, 0, 0)");
  expect(styleOf("note").outlineColor).not.toBe(styleOf("note").backgroundColor);
  expect(styleOf("empty").outlineStyle).toBe("none");
  expect(styleOf("small").outlineStyle).toBe("none");
});
