import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Figure, Heading, Notice, PullQuote } from "../index.ts";
import FromACmsExample from "./examples/from-a-cms.tsx";
import { ArticleText, type ArticleTextProps } from "./index.ts";

const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const box = (selector: string) => find(selector).getBoundingClientRect();
const styleOf = (selector: string) => getComputedStyle(find(selector));
const between = (above: string, below: string) => box(below).top - box(above).bottom;

const Nothing = () => null;

const picture = (
  <svg viewBox="0 0 40 10" role="img" aria-label="A wave">
    <path d="M0 0h40v10H0z" />
  </svg>
);

const Page = ({ width, ...props }: ArticleTextProps & { width: number }) => (
  <div id="page" style={{ width }}>
    <ArticleText {...props} />
  </div>
);

/** Columns of the page's own grid, to compare with. */
const Columns = ({ from, to }: { from: number; to: number }) => (
  <div className="np-layout">
    <div className="np-grid">
      <div id="columns" style={{ gridColumn: `${from} / ${to}` }}>
        Columns
      </div>
    </div>
  </div>
);

const expectSameColumns = (selector: string) => {
  expect(box(selector).left).toBeCloseTo(box("#columns").left, 0);
  expect(box(selector).right).toBeCloseTo(box("#columns").right, 0);
};

afterEach(() => {
  document.documentElement.style.fontSize = "";
});

describe("the grid", () => {
  test.each([
    [1440, 5, 10],
    [1150, 5, 12],
    [1000, 5, 12],
    [860, 1, 13],
    [390, 1, 13],
  ])("at %ipx the text stands in columns %i to %i", async (width, from, to) => {
    await page.viewport(1440, 900);
    await render(
      <div style={{ width }}>
        <Columns from={from} to={to} />
        <ArticleText>
          <p>{"A deep blue ".repeat(40)}</p>
        </ArticleText>
      </div>,
    );
    expect(box("p").left).toBeCloseTo(box("#columns").left, 0);
    expect(box("p").right).toBeCloseTo(Math.min(box("#columns").right, box("p").left + 640), 0);
  });

  test("the text is never wider than 640px, and starts at column 5 of a very wide page", async () => {
    await render(
      <div style={{ width: 2400 }}>
        <Columns from={5} to={10} />
        <ArticleText>
          <p>Blue</p>
        </ArticleText>
      </div>,
    );
    expect(box("p").width).toBe(640);
    expect(box("p").left).toBeCloseTo(box("#columns").left, 0);
  });

  test("the aside stands in columns 1 to 3, beside the first line", async () => {
    await render(
      <div style={{ width: 1440 }}>
        <Columns from={1} to={4} />
        <ArticleText aside={<p id="aside">18 December</p>}>
          <p id="text">Blue</p>
        </ArticleText>
      </div>,
    );
    expectSameColumns("#aside");
    const middle = (selector: string) => (box(selector).top + box(selector).bottom) / 2;
    expect(middle("#aside")).toBeCloseTo(middle("#text"), 0);
  });

  test("a tall aside does not stretch the text, and a wide quote starts below it", async () => {
    await render(
      <Page width={1440} aside={<div id="aside" style={{ height: 500 }} />}>
        <p id="one">One</p>
        <p id="two">Two</p>
        <PullQuote id="quote">Blue made the distance.</PullQuote>
      </Page>,
    );
    expect(between("#one", "#two")).toBeCloseTo(24, 0);
    expect(between("#aside", "#quote")).toBeGreaterThanOrEqual(24);
  });

  test("a tall aside at the end stays inside", async () => {
    await render(
      <Page width={1440} aside={<div id="aside" style={{ height: 500 }} />}>
        <p>One</p>
      </Page>,
    );
    expect(box(".np-article-text").bottom).toBeGreaterThanOrEqual(box("#aside").bottom);
  });

  test("on a phone the aside comes first, over the whole width", async () => {
    await render(
      <Page width={390} aside={<div id="aside">18 December</div>}>
        <p id="text">Blue</p>
      </Page>,
    );
    expect(between("#aside", "#text")).toBeCloseTo(24, 0);
    expect(box("#aside").left).toBe(box("#text").left);
    expect(box("#aside").width).toBe(box("#text").width);
  });

  test("an aside with nothing in it leaves no gap", async () => {
    const { rerender } = await render(
      <Page width={390}>
        <p>Blue</p>
      </Page>,
    );
    const { top } = box("p");
    for (const aside of [<Nothing key="nothing" />, null, ""]) {
      await rerender(
        <Page width={390} aside={aside}>
          <p>Blue</p>
        </Page>,
      );
      expect(box("p").top).toBe(top);
    }
  });

  test("it is mirrored for right to left", async () => {
    await render(
      <div dir="rtl">
        <Page width={1440} aside={<div id="aside">١٨ ديسمبر</div>}>
          <p id="text">أزرق</p>
          <PullQuote id="quote">أزرق</PullQuote>
        </Page>
      </div>,
    );
    expect(box("#aside").right).toBeCloseTo(box("#page").right - box("#page").width * (32 / 1440), -1);
    expect(box("#aside").left).toBeGreaterThan(box("#text").right);
    expect(box("#quote").left).toBeCloseTo(box("#page").left, 0);
    expect(box("#quote").right).toBeCloseTo(box("#page").right, 0);
  });
});

describe("pictures and pull quotes", () => {
  test.each([2000, 1440, 1000, 390])("at %ipx", async (width) => {
    await page.viewport(1440, 900);
    await render(
      <Page width={width}>
        <p id="text">{"A deep blue ".repeat(40)}</p>
        <Figure id="column">{picture}</Figure>
        <figure id="plain">{picture}</figure>
        <Figure id="full" width="full">
          {picture}
        </Figure>
        <p id="next">Blue</p>
        <PullQuote id="quote">Blue made the distance.</PullQuote>
        <p id="last">Blue</p>
      </Page>,
    );
    for (const wide of ["#full", "#quote"]) {
      expect(box(wide).left).toBeCloseTo(box("#page").left, 0);
      expect(box(wide).right).toBeCloseTo(box("#page").right, 0);
    }
    for (const figure of ["#column", "#plain"]) {
      expect(box(figure).left).toBeCloseTo(box("#text").left, 0);
      if (width > 860) expect(box(figure).right).toBeGreaterThan(box("#text").right + 20);
      else expect(box(figure).right).toBeCloseTo(box("#text").right, 0);
      expect(box(figure).right).toBeLessThanOrEqual(box("#page").right - 15);
    }
    expect(between("#text", "#column")).toBeCloseTo(48, 0);
    expect(between("#full", "#next")).toBeCloseTo(48, 0);
    expect(between("#next", "#quote")).toBeCloseTo(48, 0);
    expect(between("#quote", "#last")).toBeCloseTo(64, 0);
  });

  test("a picture in a list stays in the list", async () => {
    await render(
      <Page width={1440}>
        <ul>
          <li>
            <figure>{picture}</figure>
          </li>
        </ul>
      </Page>,
    );
    expect(box("figure").width).toBe(box("li").width);
  });

  test("a missing picture leaves no gap", async () => {
    await render(
      <Page width={1440}>
        <p id="one">One</p>
        <Figure id="figure">
          <img src="/missing.jpg" alt="" />
        </Figure>
        <p id="two">Two</p>
      </Page>,
    );
    await expect.poll(() => between("#one", "#two")).toBeCloseTo(24, 0);
  });

  test("a picture is not wider than its place, and keeps its shape", async () => {
    await render(
      <Page width={390}>
        <p>
          <img alt="" width={1000} height={500} src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" />
        </p>
      </Page>,
    );
    expect(box("img").width).toBe(box("p").width);
    expect(box("img").height).toBeCloseTo(box("p").width / 2, 0);
  });
});

describe("HTML from a CMS", () => {
  const html = `<h2 id="title">Blue</h2><p id="one">One <a href="#a">link</a></p><p></p><p id="two">Two</p>
    <figure id="figure"><img alt=""></figure>`;

  test.each<[string, ArticleTextProps]>([
    ["on the component itself", { dangerouslySetInnerHTML: { __html: html } }],
    // biome-ignore lint/security/noDangerouslySetInnerHtml: this is what is tested
    ["in one element inside it", { children: <div dangerouslySetInnerHTML={{ __html: html }} /> }],
  ])("%s looks the same as JSX, also with an aside", async (_, props) => {
    await render(<Page width={1440} aside={<p id="aside">18 December</p>} {...props} />);
    expect(box("#title").top - box("#page").top).toBeCloseTo(48, 0);
    expect(between("#one", "#two")).toBeCloseTo(24, 0);
    expect(styleOf("a").color).toBe(styleOf("#one").color);
    expect(box("#one").left).toBeGreaterThan(box("#aside").right);
    expect(box("#figure").width).toBeGreaterThan(box("#one").width);
  });

  test("the example shows its words", async () => {
    await render(<FromACmsExample />);
    await expect.element(page.getByRole("heading", { name: "A kept colour" })).toBeVisible();
    expect(styleOf("blockquote").paddingInlineStart).not.toBe("0px");
  });
});

describe("plain elements", () => {
  test("paragraphs", async () => {
    await render(
      <Page width={1440}>
        <p id="one">One</p>
        <p id="two">Two</p>
      </Page>,
    );
    expect(styleOf("p")).toMatchObject({ fontSize: "21px", color: "rgb(23, 23, 23)" });
    expect(styleOf("p").fontFamily).toContain("Source Serif 4");
    expect(Number.parseFloat(styleOf("p").lineHeight)).toBeCloseTo(21 * 1.55, 1);
    expect(between("#one", "#two")).toBeCloseTo(24, 0);
    expect(box("#one").top - box("#page").top).toBeCloseTo(48, 0);
  });

  test("headings have more space above than below, and less right after each other", async () => {
    await render(
      <Page width={1440}>
        <h2 id="first">First</h2>
        <p id="one">One</p>
        <h2 id="part">Part</h2>
        <h3 id="small">Small</h3>
        <p id="two">Two</p>
      </Page>,
    );
    expect(box("#first").top - box("#page").top).toBeCloseTo(48, 0);
    expect(between("#one", "#part")).toBeCloseTo(48, 0);
    expect(between("#part", "#small")).toBeCloseTo(24, 0);
    expect(between("#small", "#two")).toBeCloseTo(12, 0);
    expect(styleOf("#part").fontFamily).toContain("Besley");
    expect([styleOf("#part").fontSize, styleOf("#small").fontSize]).toEqual(["32px", "24px"]);
  });

  test("a heading component gets the same space as a plain one", async () => {
    await render(
      <Page width={1440}>
        <p id="one">One</p>
        <Heading id="part">Part</Heading>
        <p id="two">Two</p>
      </Page>,
    );
    expect(between("#one", "#part")).toBeCloseTo(48, 0);
    expect(between("#part", "#two")).toBeCloseTo(12, 0);
  });

  test("small raised and lowered characters do not move the lines apart", async () => {
    await render(
      <Page width={1440}>
        <p id="plain">Water</p>
        <p id="raised">
          H<sub>2</sub>O <sup>1</sup> <code>blue</code>
        </p>
      </Page>,
    );
    expect(box("#raised").height).toBeCloseTo(box("#plain").height, 0);
  });

  test("the break is a separator, drawn as a small mark and not as a line", async () => {
    await render(
      <Page width={1440}>
        <p>One</p>
        <hr />
        <p>Two</p>
      </Page>,
    );
    await expect.element(page.getByRole("separator")).toBeInTheDocument();
    expect(box("hr").width).toBe(36);
    expect(box("hr").height).toBe(6);
    expect(box("hr").left).toBe(box("p").left);
  });

  test("long code and wide tables scroll inside, not the page", async () => {
    await render(
      <Page width={320}>
        <pre>{"blue ".repeat(60)}</pre>
        <table>
          <tbody>
            <tr>
              {["Dayflower", "Indigo", "Prussian blue", "Ultramarine", "Smalt"].map((name) => (
                <td key={name}>{name}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </Page>,
    );
    for (const selector of ["pre", "table"]) {
      expect(find(selector).scrollWidth).toBeGreaterThan(find(selector).clientWidth);
      expect(box(selector).right).toBeLessThanOrEqual(box("#page").right - 15);
    }
    expect(find("#page").scrollWidth).toBe(320);
  });

  test("lines stand above the rows of a table only", async () => {
    await render(
      <Page width={1440}>
        <table>
          <tbody>
            <tr>
              <td>Indigo</td>
            </tr>
          </tbody>
        </table>
      </Page>,
    );
    expect(styleOf("td")).toMatchObject({
      borderTopWidth: "1px",
      borderBottomWidth: "0px",
      borderLeftWidth: "0px",
      borderRightWidth: "0px",
    });
  });

  test.each(["default", "bevy"])("marked words show on the page and on a block, %s theme", async (theme) => {
    await render(
      <div data-np-theme={theme} data-np-scheme="dark">
        <ArticleText>
          <p>
            <mark>blue</mark>
          </p>
        </ArticleText>
        <div data-np-block="blue" id="block">
          <ArticleText>
            <p>
              <mark>blue</mark>
            </p>
          </ArticleText>
        </div>
      </div>,
    );
    expect(styleOf("mark").backgroundColor).not.toBe(styleOf(`[data-np-theme="${theme}"]`).backgroundColor);
    expect(styleOf("#block mark").backgroundColor).not.toBe(styleOf("#block").backgroundColor);
  });

  test("other components keep their own look", async () => {
    const inside = (
      <Notice>
        <h2 id="words">Closed</h2>
        <p>
          Read <a href="#museum">why the museum is closed</a>.
        </p>
      </Notice>
    );
    await render(
      <>
        {inside}
        <div id="article">
          <ArticleText>{inside}</ArticleText>
        </div>
      </>,
    );
    const look = (selector: string) => {
      const { fontSize, fontFamily, lineHeight, marginBottom, textDecorationLine, color } = styleOf(selector);
      return { fontSize, fontFamily, lineHeight, marginBottom, textDecorationLine, color };
    };
    expect(look("#article #words")).toEqual(look("#words"));
    expect(look("#article a")).toEqual(look("a"));
  });

  test("a site's own CSS for one element wins", async () => {
    await render(
      <>
        <style>{".mine { font-size: 30px }"}</style>
        <ArticleText>
          <p className="mine">Blue</p>
        </ArticleText>
      </>,
    );
    expect(styleOf("p").fontSize).toBe("30px");
  });
});

describe("links", () => {
  const words = (
    <ArticleText aside={<a href="#ines">Ines Calloway</a>}>
      <p>
        <a href="#blue">Prussian blue</a>
      </p>
    </ArticleText>
  );

  test("are underlined in the text and the aside, and the line grows on hover", async () => {
    await render(words);
    for (const name of ["Ines Calloway", "Prussian blue"]) {
      const link = page.getByRole("link", { name });
      const style = getComputedStyle(link.element());
      expect(style).toMatchObject({
        textDecorationLine: "underline",
        textDecorationThickness: "1px",
        color: "rgb(23, 23, 23)",
      });
      await link.hover();
      expect(style.textDecorationThickness).toBe("2px");
    }
  });

  test("a place to link to does not look like a link", async () => {
    const html = '<p><a id="place">Berlin</a></p>';
    await render(<ArticleText {...{ dangerouslySetInnerHTML: { __html: html } }} />);
    expect(styleOf("#place").textDecorationLine).toBe("none");
  });

  test.each([
    ["default", "light", "rgb(27, 79, 216)"],
    ["default", "dark", "rgb(156, 184, 255)"],
    ["bevy", "light", "rgb(36, 104, 229)"],
    ["bevy", "dark", "rgb(143, 180, 255)"],
  ])("show focus without a gap, %s theme, %s", async (theme, scheme, outlineColor) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        {words}
      </div>,
    );
    await pressTab();
    await pressTab();
    await expect.element(page.getByRole("link", { name: "Prussian blue" })).toHaveFocus();
    expect(styleOf(":focus")).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "0px",
      outlineColor,
    });
  });
});

test("long words and addresses break in 320px, also with text twice as large", async () => {
  document.documentElement.style.fontSize = "200%";
  const word = "Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz";
  await render(
    <Page width={320} aside={word}>
      <h2>{word}</h2>
      <p>
        <a href="#long">https://example.com/stories/printmaking/2026/the-blue-that-came-from-berlin</a>
      </p>
      <ul>
        <li>{word}</li>
      </ul>
      <dl>
        <dt>{word}</dt>
      </dl>
      <blockquote>{word}</blockquote>
      <PullQuote>Blue</PullQuote>
    </Page>,
  );
  expect(find("#page").scrollWidth).toBe(320);
});

test("needs no JavaScript: the server's HTML is complete, and React keeps it", async () => {
  const onError = vi.spyOn(console, "error");
  // biome-ignore lint/security/noDangerouslySetInnerHtml: this is what is tested
  const app = <ArticleText aside="18 December" dangerouslySetInnerHTML={{ __html: "<p>Blue</p>" }} />;
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  expect(container.textContent).toBe("18 DecemberBlue");
  const paragraph = container.querySelector("p");
  const root = hydrateRoot(container, app);
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(container.querySelector("p")).toBe(paragraph);
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});
