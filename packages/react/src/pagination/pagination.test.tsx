import { useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Pagination, type PaginationProps } from "./index.ts";

const linkTo = (page: number) => `#page-${page}`;
const link = (name: string) => page.getByRole("link", { name, exact: true });
const button = (name: string) => page.getByRole("button", { name, exact: true });
const nav = () => page.getByRole("navigation").element() as HTMLElement;
const list = () => page.getByRole("list").element();
const mark = (control: Element) => control.querySelector(".np-pagination-mark")!;
const line = (control: Element) => getComputedStyle(mark(control), "::after");
const boxOf = (element: Element) => element.getBoundingClientRect();
const shown = () =>
  [...list().children]
    .filter((item) => item.getClientRects().length > 0 && item.textContent)
    .map((item) => item.textContent);

function Link({ to, ...props }: { to: string } & Record<string, unknown>) {
  return <a data-router="yes" href={to} {...props} />;
}

function InPlace({ start = 1, total = 10, onChange }: { start?: number; total?: number; onChange?: () => void }) {
  const [current, setCurrent] = useState(start);
  return (
    <Pagination
      current={current}
      total={total}
      onPageChange={(page) => {
        setCurrent(page);
        onChange?.();
      }}
    />
  );
}

test("is a named list of links: an arrow, the numbers, an arrow", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  await expect.element(page.getByRole("navigation", { name: "Pages" })).toBeVisible();
  await expect.element(page.getByRole("list")).toBeVisible();
  const links = page.getByRole("link").elements();
  expect(links.map((each) => [each.getAttribute("aria-label"), each.getAttribute("href")])).toEqual([
    ["Previous page", "#page-4"],
    ["Page 1", "#page-1"],
    ["Page 4", "#page-4"],
    ["Page 5", "#page-5"],
    ["Page 6", "#page-6"],
    ["Page 10", "#page-10"],
    ["Next page", "#page-6"],
  ]);
  expect(shown()).toEqual(["1", "…", "4", "5", "6", "…", "10"]);
  await expect.element(link("Previous page")).toHaveAttribute("rel", "prev");
  await expect.element(link("Next page")).toHaveAttribute("rel", "next");
});

test("only this page is marked as the current one, and it is still a link", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  expect([...document.querySelectorAll("[aria-current]")]).toEqual([link("Page 5").element()]);
  await expect.element(link("Page 5")).toHaveAttribute("aria-current", "page");
});

test("the name of each number has the number in it, and nothing gives it a second name", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  for (const each of page.getByRole("link").elements()) {
    expect(each.getAttribute("aria-label")).toContain(each.textContent);
    expect(each.querySelector("[title], [aria-label], title")).toBeNull();
    expect(each).not.toHaveAttribute("title");
  }
});

test("the gaps are hidden from screen readers", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  expect(page.getByRole("listitem").elements()).toHaveLength(7);
  for (const gap of page.getByText("…").elements()) expect(gap).toHaveAttribute("aria-hidden", "true");
});

test("on the first and the last page, an arrow is no link, is not read out, and keeps its place", async () => {
  const { rerender } = await render(<Pagination current={2} total={10} linkTo={linkTo} />);
  const places = () => [list().firstElementChild!, list().lastElementChild!].map((item) => boxOf(item).left);
  const before = places();
  await rerender(<Pagination current={1} total={10} linkTo={linkTo} />);
  expect(link("Previous page").elements()).toHaveLength(0);
  await expect.element(link("Next page")).toBeVisible();
  expect(list().firstElementChild).toHaveAttribute("aria-hidden", "true");
  expect(places()).toEqual(before);
  await rerender(<Pagination current={10} total={10} linkTo={linkTo} />);
  expect(link("Next page").elements()).toHaveLength(0);
  expect(list().lastElementChild).toHaveAttribute("aria-hidden", "true");
  expect(places()).toEqual(before);
});

test.each([
  ["wide", 460, 10],
  ["wide", 460, 2000],
  ["narrow", 288, 10],
  ["narrow", 288, 999],
])("in a %s space of %ipx, the arrows stay under the pointer on every page of %i", async (_, width, total) => {
  const app = (current: number) => (
    <div style={{ width }}>
      <Pagination current={current} total={total} linkTo={linkTo} />
    </div>
  );
  const { rerender } = await render(app(1));
  await document.fonts.ready;
  const places = () =>
    [list().firstElementChild!, list().lastElementChild!].map((item) => Math.round(boxOf(item).left));
  const before = places();
  for (const current of [2, 3, 4, 5, 6, 7, 8, 9, 10, total - 4, total - 3, total - 2, total - 1, total]) {
    await rerender(app(current));
    expect(places()).toEqual(before);
    expect(boxOf(nav()).height).toBe(44);
  }
});

test("with one page or none, nothing shows", async () => {
  const { container, rerender } = await render(<Pagination current={1} total={1} linkTo={linkTo} />);
  expect(container.innerHTML).toBe("");
  await rerender(<Pagination current={1} total={0} linkTo={linkTo} />);
  expect(container.innerHTML).toBe("");
});

test("a page after the last one shows the last page", async () => {
  await render(<Pagination current={40} total={10} linkTo={linkTo} />);
  await expect.element(link("Page 10")).toHaveAttribute("aria-current", "page");
  await expect.element(link("Previous page")).toHaveAttribute("href", "#page-9");
});

test("every word can be replaced", async () => {
  const words = {
    label: "Pages des œuvres",
    previousText: "Page précédente",
    nextText: "Page suivante",
    pageText: (page: number) => `Œuvres, page ${page}`,
  };
  const { rerender } = await render(<Pagination {...words} current={2} total={3} linkTo={linkTo} />);
  await expect.element(page.getByRole("navigation")).toHaveAccessibleName("Pages des œuvres");
  const names = page
    .getByRole("link")
    .elements()
    .map((each) => each.getAttribute("aria-label"));
  expect(names).toEqual(["Page précédente", "Œuvres, page 1", "Œuvres, page 2", "Œuvres, page 3", "Page suivante"]);
  await rerender(<Pagination aria-label="Reviews" current={2} total={3} linkTo={linkTo} />);
  await expect.element(page.getByRole("navigation")).toHaveAccessibleName("Reviews");
});

test("the links of a router get the address, the name, the class and the words", async () => {
  await render(
    <Pagination
      current={2}
      total={3}
      linkTo={linkTo}
      renderLink={({ href, ...props }) => <Link to={href} {...props} />}
    />,
  );
  const links = page.getByRole("link").elements();
  expect(links).toHaveLength(5);
  for (const each of links) expect(each).toHaveAttribute("data-router", "yes");
  await expect.element(link("Page 3")).toHaveAttribute("href", "#page-3");
  await expect.element(link("Page 2")).toHaveAttribute("aria-current", "page");
  expect(boxOf(link("Page 3").element()).height).toBe(44);
});

test("Tab goes through the links in order, focus is visible, and Enter follows one", async () => {
  await render(<Pagination current={2} total={3} linkTo={linkTo} />);
  for (const name of ["Previous page", "Page 1", "Page 2", "Page 3"]) {
    await pressTab();
    await expect.element(link(name)).toHaveFocus();
    expect(getComputedStyle(link(name).element())).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "3px",
      outlineColor: "rgb(27, 79, 216)",
    });
  }
  await userEvent.keyboard("{Enter}");
  expect(location.hash).toBe("#page-3");
});

test("in place, the buttons tell which page was asked for, apart from this page", async () => {
  const onPageChange = vi.fn();
  await render(<Pagination current={5} total={10} onPageChange={onPageChange} />);
  expect(page.getByRole("link").elements()).toHaveLength(0);
  await button("Page 6").click();
  await button("Previous page").click();
  await button("Next page").click();
  await button("Page 5").click();
  expect(onPageChange.mock.calls).toEqual([[6], [4], [6]]);
  await expect.element(button("Page 5")).toHaveAttribute("aria-current", "page");
});

test("the buttons do not send a form", async () => {
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  await render(
    <form onSubmit={onSubmit}>
      <InPlace />
    </form>,
  );
  await button("Page 3").click();
  expect(onSubmit).not.toHaveBeenCalled();
});

test("in place, an arrow keeps the focus on the last page, and does nothing more", async () => {
  const onChange = vi.fn();
  await render(<InPlace start={8} onChange={onChange} />);
  const next = button("Next page").element() as HTMLElement;
  next.focus();
  await userEvent.keyboard("{Enter}{Enter}");
  await expect.element(button("Page 10")).toHaveAttribute("aria-current", "page");
  expect(document.activeElement).toBe(next);
  expect(next).toHaveAttribute("aria-disabled", "true");
  await userEvent.keyboard("{Enter} ");
  expect(onChange).toHaveBeenCalledTimes(2);
  expect(document.activeElement).toBe(next);
});

test("in place, a number keeps the focus when the numbers around it change", async () => {
  await render(<InPlace start={4} />);
  const five = button("Page 5").element() as HTMLElement;
  five.focus();
  await userEvent.keyboard("{Enter}");
  await expect.element(button("Page 5")).toHaveAttribute("aria-current", "page");
  expect(shown()).toEqual(["1", "…", "4", "5", "6", "…", "10"]);
  expect(document.activeElement).toBe(five);
});

test("a number has a line under it with the mouse on it, and not before", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  const four = link("Page 4").element();
  expect(line(four).content).toBe("none");
  await link("Page 4").hover();
  expect(line(four)).toMatchObject({ content: '""', borderBottomWidth: "3px", borderBottomStyle: "solid" });
});

test("every underline is at the same height, under a number, this page or an arrow", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  await document.fonts.ready;
  const tops: number[] = [];
  for (const each of page.getByRole("link").elements()) {
    await userEvent.hover(each);
    const { content, top, borderBottomWidth } = line(each);
    expect([content, borderBottomWidth]).toEqual(['""', "3px"]);
    tops.push(boxOf(mark(each)).top + Number.parseFloat(top));
  }
  expect(tops).toHaveLength(7);
  expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(0.1);
  expect(tops[0]).toBeLessThan(boxOf(nav()).bottom - 3);
});

test("this page keeps its line and stands on the same line of text as the others", async () => {
  await render(<Pagination current={5} total={10} linkTo={linkTo} />);
  const five = link("Page 5").element();
  expect(line(five).content).toBe('""');
  expect(getComputedStyle(five).fontWeight).toBe("600");
  expect(getComputedStyle(link("Page 4").element()).fontWeight).toBe("400");
  expect(boxOf(mark(five)).top).toBe(boxOf(mark(link("Page 4").element())).top);
});

test("choosing a page moves none of the numbers that stay", async () => {
  await render(<InPlace start={1} total={7} />);
  await document.fonts.ready;
  const places = () =>
    page
      .getByRole("button")
      .elements()
      .map((each) => boxOf(each).left);
  const before = places();
  for (const name of ["Page 4", "Page 7", "Page 1"]) {
    await button(name).click();
    expect(places()).toEqual(before);
  }
});

test("an arrow that leads nowhere is softer, and has no line under it", async () => {
  await render(<InPlace start={1} />);
  const previous = button("Previous page").element();
  expect(getComputedStyle(previous).color).not.toBe(getComputedStyle(button("Next page").element()).color);
  await userEvent.hover(previous);
  expect(line(previous).content).toBe("none");
});

test("everything is at least 44px high and wide", async () => {
  await render(<Pagination current={1} total={7} linkTo={linkTo} />);
  for (const each of [...page.getByRole("link").elements(), list().firstElementChild!]) {
    expect(boxOf(each).width).toBeGreaterThanOrEqual(44);
    expect(boxOf(each).height).toBeGreaterThanOrEqual(44);
  }
});

test("on a small phone it is one row with fewer numbers, and what is hidden is not read out", async () => {
  const app = (current: number, total: number) => (
    <div data-testid="space" style={{ width: 288 }}>
      <Pagination current={current} total={total} linkTo={linkTo} />
    </div>
  );
  const { rerender } = await render(app(5, 10));
  await document.fonts.ready;
  const names = () =>
    page
      .getByRole("link")
      .elements()
      .map((each) => each.getAttribute("aria-label"));
  expect(shown()).toEqual(["1", "…", "5", "…", "10"]);
  expect(names()).toEqual(["Previous page", "Page 1", "Page 5", "Page 10", "Next page"]);
  await rerender(app(4, 10));
  expect(shown()).toEqual(["1", "…", "4", "…", "10"]);
  for (const total of [2, 4, 5, 6, 7, 8, 10, 100, 999]) {
    for (const current of new Set([1, 2, 3, 4, 5, Math.ceil(total / 2), total - 1, total])) {
      if (current > total) continue;
      await rerender(app(current, total));
      expect(page.getByTestId("space").element().scrollWidth).toBeLessThanOrEqual(288);
      expect(boxOf(nav()).height, `page ${current} of ${total}`).toBe(44);
      for (const each of page.getByRole("link").elements()) expect(boxOf(each).width).toBeGreaterThanOrEqual(44);
    }
  }
});

test("five pages all show from 308px, and more pages from 396px", async () => {
  const app = (width: number, total: number) => (
    <div style={{ width }}>
      <Pagination current={1} total={total} linkTo={linkTo} />
    </div>
  );
  const { rerender } = await render(app(308, 5));
  expect(shown()).toEqual(["1", "2", "3", "4", "5"]);
  expect(boxOf(nav()).height).toBe(44);
  await rerender(app(307, 5));
  expect(shown()).toEqual(["1", "2", "3", "…", "5"]);
  await rerender(app(396, 7));
  expect(shown()).toHaveLength(7);
  expect(boxOf(nav()).height).toBe(44);
  await rerender(app(395, 7));
  expect(shown()).toEqual(["1", "2", "3", "…", "7"]);
});

test("long numbers and large text wrap and never stick out, at any width", async () => {
  document.documentElement.style.fontSize = "200%";
  onTestFinished(() => {
    document.documentElement.style.fontSize = "";
  });
  await render(
    <div data-testid="space">
      <Pagination current={1499} total={2000} linkTo={linkTo} />
    </div>,
  );
  const space = page.getByTestId("space").element() as HTMLElement;
  for (let width = 160; width <= 900; width += 20) {
    space.style.width = `${width}px`;
    expect(space.scrollWidth).toBeLessThanOrEqual(width);
  }
});

test("it keeps its width beside something else, and shrinks where there is no room", async () => {
  await page.viewport(800, 640);
  onTestFinished(() => page.viewport(414, 896));
  const app = (width: number) => (
    <div data-testid="space" style={{ display: "flex", justifyContent: "center", width }}>
      <Pagination current={5} total={10} linkTo={linkTo} />
    </div>
  );
  const { rerender } = await render(app(700));
  expect(boxOf(nav()).width).toBe(396);
  expect(shown()).toHaveLength(7);
  await rerender(app(288));
  expect(boxOf(nav()).width).toBe(288);
  expect(shown()).toHaveLength(5);
});

test("inside something as wide as its content, it does not stick out of a phone", async () => {
  await page.viewport(320, 640);
  onTestFinished(() => page.viewport(414, 896));
  await render(
    <div data-testid="space" style={{ display: "grid", justifyContent: "start", width: 288 }}>
      <div>
        <Pagination current={2} total={10} linkTo={linkTo} />
      </div>
    </div>,
  );
  expect(page.getByTestId("space").element().scrollWidth).toBe(288);
  expect(shown()).toEqual(["1", "2", "3", "…", "10"]);
  expect(boxOf(nav()).height).toBe(44);
});

test("a site can put it in the middle", async () => {
  await render(
    <div style={{ width: 500 }}>
      <Pagination current={1} total={3} linkTo={linkTo} style={{ justifyContent: "center" }} />
    </div>,
  );
  const [outside, inside] = [boxOf(nav()), boxOf(list())];
  expect(inside.left - outside.left).toBeCloseTo(outside.right - inside.right, 1);
  expect(inside.left - outside.left).toBeGreaterThan(100);
});

test("from right to left, the order turns and the arrows point the other way", async () => {
  await render(
    <div dir="rtl">
      <Pagination current={2} total={3} linkTo={linkTo} />
      <div dir="ltr">
        <Pagination label="English" current={2} total={3} linkTo={linkTo} />
      </div>
    </div>,
  );
  const lefts = [...page.getByRole("list").first().element().children].map((item) => boxOf(item).left);
  expect(lefts).toEqual([...lefts].sort((a, b) => b - a));
  const turned = [...document.querySelectorAll("nav svg")].map((icon) => getComputedStyle(icon).transform);
  expect(turned).toEqual(["matrix(-1, 0, 0, 1, 0, 0)", "matrix(-1, 0, 0, 1, 0, 0)", "none", "none"]);
});

test("on a block, everything takes the block's text colour", async () => {
  document.documentElement.dataset.npScheme = "dark";
  await render(
    <div data-np-block="blue">
      <Pagination current={2} total={3} linkTo={linkTo} />
    </div>,
  );
  await pressTab();
  const { color, outlineColor } = getComputedStyle(link("Previous page").element());
  expect([color, outlineColor]).toEqual(["rgb(23, 23, 23)", "rgb(23, 23, 23)"]);
  expect(line(link("Page 2").element()).borderBottomColor).toBe("rgb(23, 23, 23)");
});

test.each<[string, Pick<PaginationProps, "linkTo" | "onPageChange">, number]>([
  ["links", { linkTo }, 7],
  ["buttons", { onPageChange: () => {} }, 7],
])("the server's HTML has all the %s, and React keeps it", async (_, way, count) => {
  const onError = vi.spyOn(console, "error");
  const app = <Pagination current={5} total={10} {...(way as { linkTo: typeof linkTo })} />;
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  expect(container.querySelectorAll("a[href], button")).toHaveLength(count);
  const before = container.querySelector("nav");
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(container.querySelector("nav")).toBe(before);
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
  onError.mockRestore();
});

test("one way of moving is needed, and only one", () => {
  const props = { current: 1, total: 2 };
  // @ts-expect-error: it needs linkTo or onPageChange
  const none = <Pagination {...props} />;
  // @ts-expect-error: not both
  const both = <Pagination {...props} linkTo={linkTo} onPageChange={() => {}} />;
  expect([none, both]).toHaveLength(2);
});
