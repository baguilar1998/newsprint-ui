import type { CSSProperties, ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { ArticleText } from "../article-text/index.ts";
import { Text } from "../text/index.ts";
import { Separator, type SeparatorVariant } from "./index.ts";

const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const boxOf = (selector: string) => find(selector).getBoundingClientRect();
const styleOf = (selector: string, part?: string) => getComputedStyle(find(selector), part);
const variants: SeparatorVariant[] = ["line", "squares", "double"];

const Story = ({ children }: { children: ReactNode }) => (
  <ArticleText>
    <p id="before">One</p>
    {children}
    <p id="after">Two</p>
  </ArticleText>
);

describe("what a screen reader gets", () => {
  test.each(variants)("%s is the browser's own separator", async (variant) => {
    await render(<Separator variant={variant} />);
    const separator = page.getByRole("separator").element();
    expect(separator.tagName).toBe("HR");
    expect(separator).not.toHaveAttribute("role");
    expect(separator).not.toHaveAttribute("aria-orientation");
  });

  test("a vertical one says so", async () => {
    await render(<Separator orientation="vertical" />);
    await expect.element(page.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
  });

  test.each(["horizontal", "vertical"] as const)("a %s one can be hidden", async (orientation) => {
    await render(<Separator orientation={orientation} aria-hidden />);
    expect(find(".np-separator")).toHaveAttribute("aria-hidden", "true");
    expect(page.getByRole("separator").elements()).toHaveLength(0);
  });
});

describe("a horizontal one", () => {
  test.each<[string, CSSProperties]>([
    ["a plain element", {}],
    ["a grid", { display: "grid", justifyItems: "start" }],
    ["a column", { display: "flex", flexDirection: "column", alignItems: "start" }],
  ])("is as wide as its place and adds no space in %s", async (_, style) => {
    await render(
      <div id="place" style={{ width: 300, ...style }}>
        <Separator />
      </div>,
    );
    expect(boxOf(".np-separator").width).toBe(300);
    expect(boxOf("#place").height).toBe(1);
  });

  test("the double rule is a thick line, a gap and a thin line", async () => {
    await render(<Separator variant="double" />);
    expect(boxOf(".np-separator").height).toBe(7);
    expect(styleOf(".np-separator").borderBlockStartWidth).toBe("3px");
    expect(styleOf(".np-separator").borderBlockEndWidth).toBe("1px");
  });

  test("keeps its height in a column that is too short", async () => {
    await render(
      <div style={{ display: "flex", flexDirection: "column", height: 4 }}>
        <Separator variant="double" />
        <Text>One</Text>
      </div>,
    );
    expect(boxOf(".np-separator").height).toBe(7);
  });
});

describe("a vertical one", () => {
  test.each(["start", "center", "stretch"])(
    "is as high as the words, in the middle of a row with %s",
    async (align) => {
      await render(
        <div id="row" style={{ display: "flex", alignItems: align, height: 60, fontSize: 20 }}>
          <Separator orientation="vertical" />
        </div>,
      );
      const line = boxOf(".np-separator");
      expect(line.width).toBe(1);
      expect(line.height).toBe(20);
      expect(line.top - boxOf("#row").top).toBe(20);
    },
  );

  test("grows with the text, and does not make a line of text higher", async () => {
    await render(
      <>
        <Text id="plain">18 December</Text>
        <Text id="with">
          18 December <Separator orientation="vertical" /> 6 min read
        </Text>
      </>,
    );
    expect(boxOf("#with").height).toBeCloseTo(boxOf("#plain").height, 0);
    const before = boxOf(".np-separator").height;
    document.documentElement.style.fontSize = "200%";
    expect(boxOf(".np-separator").height).toBeCloseTo(2 * before, 0);
    document.documentElement.style.removeProperty("font-size");
  });

  test("works in a paragraph from the server", async () => {
    const onError = vi.spyOn(console, "error");
    const container = document.body.appendChild(document.createElement("div"));
    const app = (
      <p>
        18 December <Separator orientation="vertical" /> 6 min read
      </p>
    );
    container.innerHTML = renderToString(app);
    expect(container.querySelectorAll("p")).toHaveLength(1);
    const root = hydrateRoot(container, app);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(onError).not.toHaveBeenCalled();
    root.unmount();
    container.remove();
    onError.mockRestore();
  });
});

describe("in ArticleText", () => {
  const look = (selector: string) => {
    const mark = styleOf(selector);
    const middle = styleOf(selector, "::before");
    const { left, top, width, height } = boxOf(selector);
    return {
      place: [left, top - boxOf("#before").bottom, width, height, boxOf("#after").top - top],
      edges: [mark.borderInlineStart, mark.borderInlineEnd, mark.borderBlockStart, mark.backgroundColor],
      middle: [middle.borderInlineStart, middle.height, middle.marginInlineStart],
    };
  };

  test("the squares and a plain hr look the same", async () => {
    const { rerender } = await render(
      <Story>
        <hr />
      </Story>,
    );
    const plain = look("hr");
    expect(plain.place.slice(1)).toEqual([48, 36, 6, 54]);
    await rerender(
      <Story>
        <Separator variant="squares" />
      </Story>,
    );
    expect(look(".np-separator")).toEqual(plain);
  });

  test("a plain hr is still a plain line outside it", async () => {
    await render(<hr style={{ width: 200 }} />);
    expect(boxOf("hr").width).toBeGreaterThanOrEqual(200);
    expect(styleOf("hr", "::before").content).toBe("none");
  });

  test.each(["line", "double"] as const)("a %s takes the same space as a break", async (variant) => {
    await render(
      <Story>
        <Separator variant={variant} />
      </Story>,
    );
    expect(boxOf(".np-separator").top - boxOf("#before").bottom).toBe(48);
    expect(boxOf("#after").top - boxOf(".np-separator").bottom).toBe(48);
    expect(boxOf(".np-separator").width).toBe(boxOf("#before").width);
  });

  test("a vertical one in a paragraph gets no space", async () => {
    await render(
      <Story>
        <p>
          One <Separator orientation="vertical" /> Two
        </p>
      </Story>,
    );
    expect(styleOf(".np-separator").marginBlock).toBe("0px");
  });
});

describe("colour", () => {
  test.each([
    ["default", "light", "rgb(207, 205, 199)", "rgb(23, 23, 23)", "rgb(91, 91, 88)"],
    ["default", "dark", "rgb(65, 65, 63)", "rgb(242, 241, 238)", "rgb(171, 170, 165)"],
    ["bevy", "light", "rgb(214, 215, 218)", "rgb(26, 26, 28)", "rgb(92, 93, 98)"],
  ])("in the %s theme, %s", async (theme, scheme, line, ink, soft) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Separator />
        <Separator variant="double" />
        <Separator variant="squares" />
        <Separator orientation="vertical" />
      </div>,
    );
    expect(styleOf(".np-separator-line").borderBlockStartColor).toBe(line);
    expect(styleOf(".np-separator-vertical").borderInlineStartColor).toBe(line);
    expect(styleOf(".np-separator-double").borderBlockStartColor).toBe(ink);
    expect(styleOf(".np-separator-squares").borderInlineStartColor).toBe(soft);
  });

  test("on a block it is the text colour, and a line is at 35%", async () => {
    await render(
      <div data-np-block="blue" data-np-scheme="dark">
        <Separator />
        <Separator variant="double" />
        <Separator variant="squares" />
      </div>,
    );
    expect(styleOf(".np-separator-line").borderBlockStartColor).toBe("rgba(23, 23, 23, 0.35)");
    expect(styleOf(".np-separator-double").borderBlockStartColor).toBe("rgb(23, 23, 23)");
    expect(styleOf(".np-separator-squares").borderInlineStartColor).toBe("rgb(23, 23, 23)");
  });
});
