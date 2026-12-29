import type { ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Avatar } from "../avatar/index.ts";
import { Button } from "../button/index.ts";
import { TextLink } from "../text-link/index.ts";
import { Byline } from "./index.ts";

const root = () => document.querySelector<HTMLElement>(".np-byline")!;
const names = () => document.querySelector<HTMLElement>(".np-byline-authors")!;
const boxOf = (element: Element) => element.getBoundingClientRect();
const link = (name: string) => page.getByRole("link", { name }).element();

function hitHeight(element: Element) {
  const { left, top, width, height } = boxOf(element);
  const x = left + width / 2;
  const middle = top + height / 2;
  const hits = (y: number) => document.elementFromPoint(x, y) === element;
  let above = 0;
  let below = 0;
  while (hits(middle - above - 0.1)) above += 0.1;
  while (hits(middle + below + 0.1)) below += 0.1;
  return Math.round(above + below);
}

describe("names", () => {
  test.each<[string, ReactNode | ReactNode[], string]>([
    ["one", "Ines Calloway", "By Ines Calloway"],
    ["one in a list", ["Ines Calloway"], "By Ines Calloway"],
    ["two", ["Ines Calloway", "Marc Oyelaran"], "By Ines Calloway and Marc Oyelaran"],
    ["three", ["Ines Calloway", "Marc Oyelaran", "Tomas Adeyemi"], "By Ines Calloway, Marc Oyelaran and Tomas Adeyemi"],
    ["empty places", [null, "Ines Calloway", "", false, "Marc Oyelaran"], "By Ines Calloway and Marc Oyelaran"],
    [
      "a fragment is one name",
      <>
        <i>Ines</i> Calloway
      </>,
      "By Ines Calloway",
    ],
    [
      "a fragment in a list is one name",
      [
        <>
          <i>Ines</i> Calloway
        </>,
        "Marc Oyelaran",
      ],
      "By Ines Calloway and Marc Oyelaran",
    ],
  ])("%s", async (_, authors, words) => {
    await render(<Byline authors={authors} />);
    expect(names().textContent).toBe(words);
  });

  test("the words can be replaced, or left out without a stray space", async () => {
    const authors = ["Inés", "Marc", "Tomas"];
    const { rerender } = await render(<Byline authors={authors} byText="Por" andText="y" />);
    expect(names().textContent).toBe("Por Inés, Marc y Tomas");
    await rerender(<Byline authors={authors} byText="" andText="" />);
    expect(names().textContent).toBe("Inés, Marc, Tomas");
  });

  test("a list of links without keys gives no warning", async () => {
    const onError = vi.spyOn(console, "error");
    const authors = ["Ines", "Marc"].map((name) => {
      // biome-ignore lint/correctness/useJsxKeyInIterable: this is what the test is about
      return <a href={`#${name}`}>{name}</a>;
    });
    await render(<Byline authors={authors} />);
    expect(names().textContent).toBe("By Ines and Marc");
    expect(onError).not.toHaveBeenCalled();
    onError.mockRestore();
  });
});

describe("missing parts", () => {
  test.each<[string, ReactNode | ReactNode[]]>([
    ["nothing", undefined],
    ["an empty list", []],
    ["an empty word", ""],
    ["a list of nothing", [null, "", false]],
  ])("no names: %s", async (_, authors) => {
    await render(<Byline authors={authors} date="18 December 2026" />);
    expect(root().textContent).toBe("18 December 2026");
    expect(root().children).toHaveLength(1);
  });

  test("no date leaves no gap", async () => {
    await render(<Byline authors="Ines Calloway" date="" />);
    expect(root().children).toHaveLength(1);
    expect(boxOf(root()).height).toBe(boxOf(names()).height);
  });

  test("with nothing at all, it takes no place", async () => {
    await render(
      <Byline>
        {null}
        {false}
      </Byline>,
    );
    expect(getComputedStyle(root()).display).toBe("none");
  });
});

describe("lines", () => {
  test("are 4px apart, also with links, and buttons get 12px", async () => {
    await render(
      <Byline authors={<a href="#ines">Ines</a>} date={<time dateTime="2026-12-18">18 December 2026</time>}>
        <p>
          <TextLink href="#prints">Printmaking</TextLink>, 6 minute read
        </p>
        <div>
          <Button>Save</Button>
          <Button>Share</Button>
        </div>
      </Byline>,
    );
    const lines = [...root().children].map(boxOf);
    const gaps = lines.slice(1).map((line, index) => line.top - lines[index]!.bottom);
    expect(gaps[0]).toBeCloseTo(4, 1);
    expect(gaps[1]).toBeCloseTo(4, 1);
    expect(gaps[2]).toBeCloseTo(12, 1);
    expect(lines[0]!.height).toBeCloseTo(17 * 1.45, 0);
    expect(lines[2]!.height).toBeCloseTo(lines[0]!.height, 1);

    const [save, share] = page.getByRole("button").elements().map(boxOf);
    expect(share!.left - save!.right).toBeCloseTo(8, 1);
    expect(share!.top).toBe(save!.top);
  });

  test("a single button keeps its own width, and has no space above it when it is alone", async () => {
    const { rerender } = await render(
      <Byline date="Today">
        <Button>Save</Button>
      </Byline>,
    );
    const button = page.getByRole("button").element();
    expect(boxOf(button).width).toBeLessThan(100);
    expect(boxOf(button).top - boxOf(root().children[0]!).bottom).toBeCloseTo(12, 1);
    await rerender(
      <Byline>
        <Button>Save</Button>
      </Byline>,
    );
    expect(boxOf(page.getByRole("button").element()).top).toBe(boxOf(root()).top);
  });

  test("long names wrap with text twice as large", async () => {
    document.documentElement.style.fontSize = "200%";
    await render(
      <div style={{ width: 288 }}>
        <Byline
          authors={[
            <a key="1" href="#long">
              Wolfeschlegelsteinhausenbergerdorff
            </a>,
            "Marc Oyelaran",
          ]}
          date="Donaudampfschifffahrtsgesellschaft"
        >
          <p>Donaudampfschifffahrtsgesellschaft</p>
        </Byline>
      </div>,
    );
    expect(root().scrollWidth).toBeLessThanOrEqual(288);
    for (const line of root().children) expect(line.scrollWidth).toBeLessThanOrEqual(288);
    document.documentElement.style.fontSize = "";
  });
});

describe("links", () => {
  test("one linked name is 44px high to press, whoever draws the link", async () => {
    const { rerender } = await render(
      <div style={{ padding: 40 }}>
        <Byline authors={<a href="#ines">Ines Calloway</a>} date="18 December 2026" />
      </div>,
    );
    expect(hitHeight(link("Ines Calloway"))).toBeGreaterThanOrEqual(44);
    await rerender(
      <div style={{ padding: 40 }}>
        <Byline authors={<TextLink href="#ines">Ines Calloway</TextLink>}>
          <div>
            <Button>Save</Button>
          </div>
        </Byline>
      </div>,
    );
    expect(hitHeight(link("Ines Calloway"))).toBeGreaterThanOrEqual(44);
    expect(hitHeight(page.getByRole("button").element())).toBeGreaterThanOrEqual(44);
  });

  test("a name of two letters is 44px wide to press", async () => {
    await render(<Byline authors={<a href="#li">Li</a>} date="18 December 2026" />);
    const { left, top } = boxOf(link("Li"));
    expect(document.elementFromPoint(left + 43, top + 10)).toBe(link("Li"));
  });

  test("links on lines that touch are each at least 24px high, and do not cover each other", async () => {
    await render(
      <div style={{ width: 130, padding: 40 }}>
        <Byline
          authors={[
            <a key="ines" href="#ines">
              Ines Calloway
            </a>,
            <a key="marc" href="#marc">
              Marc Oyelaran
            </a>,
          ]}
          byText=""
          date={<a href="#archive">December 2026</a>}
        />
      </div>,
    );
    const links = page.getByRole("link").elements();
    expect(new Set(links.map((each) => Math.round(boxOf(each).top))).size).toBe(3);
    for (const each of links) expect(hitHeight(each)).toBeGreaterThanOrEqual(24);
  });

  test("one linked name gives way when the next line has a link", async () => {
    await render(<Byline authors={<a href="#ines">Ines Calloway</a>} date={<a href="#archive">18 December 2026</a>} />);
    expect(hitHeight(link("Ines Calloway"))).toBeLessThan(30);
    expect(hitHeight(link("18 December 2026"))).toBeGreaterThanOrEqual(24);
  });

  test("are underlined, thicker on hover, and keep that with focus", async () => {
    await render(<Byline authors={<a href="#ines">Ines Calloway</a>} />);
    const style = getComputedStyle(link("Ines Calloway"));
    expect(style).toMatchObject({ textDecorationLine: "underline", textDecorationThickness: "1px" });
    expect(style.color).toBe("rgb(23, 23, 23)");
    expect(style.outlineStyle).toBe("none");
    await pressTab();
    expect(document.activeElement).toBe(link("Ines Calloway"));
    await userEvent.hover(page.getByRole("link"));
    expect(style).toMatchObject({
      textDecorationThickness: "2px",
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "0px",
      outlineColor: "rgb(27, 79, 216)",
    });
  });

  test("Tab goes through the names in order", async () => {
    await render(
      <Byline
        authors={[
          <a key="ines" href="#ines">
            Ines
          </a>,
          <a key="marc" href="#marc">
            Marc
          </a>,
        ]}
      />,
    );
    await pressTab();
    expect(document.activeElement).toBe(link("Ines"));
    await pressTab();
    expect(document.activeElement).toBe(link("Marc"));
  });
});

describe("avatars", () => {
  const avatars = () => document.querySelector<HTMLElement>(".np-byline-avatars")!;
  const lines = () => document.querySelector<HTMLElement>(".np-byline-lines")!;
  const show = (width: number, avatar: ReactNode, more?: ReactNode) =>
    render(
      <div style={{ width, padding: 40 }}>
        <Byline avatars={avatar} authors={<a href="#ines">Ines Calloway</a>} date="18 December 2026">
          {more}
        </Byline>
      </div>,
    );

  test("without them, the byline has no extra elements", async () => {
    await render(<Byline authors="Ines Calloway" avatars={[null, false]} />);
    expect([...root().children]).toEqual([names()]);
    expect(root().className).toBe("np-byline");
  });

  test("one stands 12px beside the lines, and the name is said once", async () => {
    await show(300, <Avatar name="Ines Calloway" />);
    expect(boxOf(lines()).left - boxOf(avatars()).right).toBeCloseTo(12, 1);
    expect(boxOf(lines()).top).toBe(boxOf(avatars()).top);
    expect(page.getByRole("img").elements()).toHaveLength(0);
  });

  test("a single line stands in the middle of the picture", async () => {
    await render(<Byline avatars={<Avatar name="Ines Calloway" />} authors="Ines Calloway" />);
    const middle = (element: Element) => (boxOf(element).top + boxOf(element).bottom) / 2;
    expect(middle(names())).toBeCloseTo(middle(avatars()), 0);
  });

  test("several stand 4px apart, and go above the lines in a narrow place", async () => {
    const people = ["Ines Calloway", "Marc Oyelaran", "Tomas Adeyemi"].map((name) => <Avatar key={name} name={name} />);
    await show(200, people);
    const [first, second] = [...avatars().children].map(boxOf);
    expect(second!.left - first!.right).toBeCloseTo(4, 1);
    expect(boxOf(lines()).left).toBe(boxOf(avatars()).left);
    expect(boxOf(lines()).top - boxOf(avatars()).bottom).toBeCloseTo(8, 1);
  });

  test("the lines, buttons and links keep their own rules", async () => {
    await show(
      300,
      <Avatar name="Ines Calloway" />,
      <div>
        <Button>Save</Button>
        <Button>Share</Button>
      </div>,
    );
    const boxes = [...lines().children].map(boxOf);
    expect(boxes[1]!.top - boxes[0]!.bottom).toBeCloseTo(4, 1);
    expect(boxes[2]!.top - boxes[1]!.bottom).toBeCloseTo(12, 1);
    const [save, share] = page.getByRole("button").elements().map(boxOf);
    expect(share!.left - save!.right).toBeCloseTo(8, 1);
    expect(hitHeight(link("Ines Calloway"))).toBeGreaterThanOrEqual(44);
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(23, 23, 23)", "rgb(91, 91, 88)"],
    ["default", "dark", "rgb(242, 241, 238)", "rgb(171, 170, 165)"],
    ["bevy", "light", "rgb(26, 26, 28)", "rgb(92, 93, 98)"],
    ["bevy", "dark", "rgb(241, 241, 243)", "rgb(171, 173, 179)"],
  ])("%s theme, %s: bold names, soft date", async (theme, scheme, ink, soft) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Byline authors="Ines Calloway" date="18 December 2026" />
      </div>,
    );
    expect(getComputedStyle(names())).toMatchObject({ color: ink, fontWeight: "600" });
    expect(getComputedStyle(page.getByText("18 December 2026").element())).toMatchObject({
      color: soft,
      fontWeight: "400",
    });
  });

  test("on a block, words, links and focus use the block's dark text, also in dark", async () => {
    await render(
      <div data-np-scheme="dark">
        <div data-np-block="blue">
          <Byline authors={<a href="#ines">Ines Calloway</a>} date="18 December 2026" />
        </div>
      </div>,
    );
    await pressTab();
    expect(getComputedStyle(link("Ines Calloway"))).toMatchObject({
      color: "rgb(23, 23, 23)",
      outlineColor: "rgb(23, 23, 23)",
    });
    expect(getComputedStyle(page.getByText("18 December 2026").element()).color).toBe("rgb(23, 23, 23)");
  });
});

test("works from server HTML, with links and more lines", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <Byline
      authors={[
        <a key="ines" href="#ines">
          Ines
        </a>,
        "Marc",
        "Tomas",
      ]}
      date={<time dateTime="2026-12-18">18 December 2026</time>}
    >
      <p>6 minute read</p>
    </Byline>
  );
  container.innerHTML = renderToString(app);
  expect(container.textContent).toBe("By Ines, Marc and Tomas18 December 20266 minute read");
  const fromServer = names();
  const hydrated = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(names()).toBe(fromServer);
  expect(onError).not.toHaveBeenCalled();
  hydrated.unmount();
  container.remove();
  onError.mockRestore();
});
