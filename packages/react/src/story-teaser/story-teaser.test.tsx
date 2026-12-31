import { type ComponentProps, createRef, type ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Button } from "../button/index.ts";
import { StoryTeaser, type StoryTeaserVariant } from "./index.ts";

const svg = (size: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" ${size}><path fill="#a9c8f7" d="M0 0h400v400H0z"/></svg>`)}`;
const wide = svg('width="300" height="200"');
const lost = "data:,";

const image = (props: ComponentProps<"img"> = {}) => <img src={wide} width={300} height={200} alt="" {...props} />;
const title = <a href="#tide">High tide</a>;
const variants: StoryTeaserVariant[] = ["picture", "list", "lead", "opinion"];

const teaser = () => page.getByRole("article").element() as HTMLElement;
const find = (name: string) => teaser().querySelector<HTMLElement>(`.np-story-teaser-${name}`)!;
const boxOf = (name: string) => find(name).getBoundingClientRect();
const link = () => page.getByRole("link", { name: "High tide" });
const ratio = () => Number(teaser().style.getPropertyValue("--np-story-ratio"));

const middleOf = (element: Element) => {
  element.scrollIntoView({ block: "center" });
  const { left, top, width, height } = element.getBoundingClientRect();
  return document.elementFromPoint(left + width / 2, top + height / 2);
};

const inPlace = (width: number, children: ReactNode) => render(<div style={{ width }}>{children}</div>);

beforeEach(() => page.viewport(1280, 900));

describe("words", () => {
  test.each<[StoryTeaserVariant, number, string]>([
    ["picture", 3, "np-heading-large"],
    ["list", 3, "np-heading-large"],
    ["lead", 2, "np-heading-lead"],
    ["opinion", 2, "np-heading-display"],
  ])("a %s has a headline of level %i, and another level keeps its size", async (variant, level, size) => {
    const screen = await render(<StoryTeaser title={title} variant={variant} />);
    expect(page.getByRole("heading", { name: "High tide", level }).element()).toHaveClass(size);
    await screen.rerender(<StoryTeaser title={title} variant={variant} level={4} />);
    expect(page.getByRole("heading", { name: "High tide", level: 4 }).element()).toHaveClass(size);
  });

  test.each(variants)("a %s with only a headline leaves nothing empty", async (variant) => {
    await render(<StoryTeaser title={title} variant={variant} />);
    expect(teaser().querySelectorAll(":empty")).toHaveLength(0);
    expect(teaser().querySelector(".np-story-teaser-frame")).toBeNull();
  });

  test("a story without a link is only words", async () => {
    await render(<StoryTeaser title="High tide" picture={image()} />);
    expect(page.getByRole("link").elements()).toHaveLength(0);
    await expect.element(page.getByRole("heading", { name: "High tide" })).toBeVisible();
  });
});

describe("one link", () => {
  test.each(variants)("the picture of a %s opens the story, without a second link or tab stop", async (variant) => {
    await inPlace(
      1000,
      <>
        <StoryTeaser title={title} variant={variant} picture={image()} />
        <Button>After</Button>
      </>,
    );
    expect(middleOf(find("frame"))).toBe(link().element());
    expect(page.getByRole("link").elements()).toHaveLength(1);
    await pressTab();
    await expect.element(link()).toHaveFocus();
    await pressTab();
    await expect.element(page.getByRole("button", { name: "After" })).toHaveFocus();
  });

  test.each(variants)("the other links, words and buttons of a %s still work", async (variant) => {
    const onSave = vi.fn();
    await inPlace(
      1000,
      <StoryTeaser
        title={title}
        variant={variant}
        picture={image()}
        summary="Cut into wood."
        details={
          <>
            By <a href="#ines">Ines Calloway</a>
          </>
        }
      >
        <Button onClick={onSave}>Save</Button>
      </StoryTeaser>,
    );
    const author = page.getByRole("link", { name: "Ines Calloway" });
    expect(middleOf(author.element())).toBe(author.element());
    expect(middleOf(find("summary"))).toBe(find("summary"));
    await page.getByRole("button", { name: "Save" }).click();
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  test("the mouse on the picture underlines the headline", async () => {
    await inPlace(300, <StoryTeaser title={title} picture={image()} />);
    expect(getComputedStyle(link().element()).textDecorationLine).toBe("none");
    await userEvent.hover(find("frame"), { force: true });
    expect(getComputedStyle(link().element()).textDecorationLine).toBe("underline");
  });

  test("without a picture, only the headline opens the story", async () => {
    await inPlace(1000, <StoryTeaser title={title} variant="lead" details="By Ines Calloway" />);
    const { left, top } = boxOf("words");
    expect(document.elementFromPoint(left + 4, top + 4)).not.toBe(link().element());
    expect(middleOf(page.getByRole("heading").element())).toBe(link().element());
  });

  test.each(variants)("focus shows a 3px outline that nothing cuts off, in a %s", async (variant) => {
    await inPlace(1000, <StoryTeaser title={title} variant={variant} picture={image()} />);
    await pressTab();
    expect(getComputedStyle(link().element())).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineColor: variant === "lead" || variant === "opinion" ? "rgb(23, 23, 23)" : "rgb(27, 79, 216)",
    });
    for (let parent = link().element().parentElement; parent !== teaser(); parent = parent!.parentElement) {
      expect(getComputedStyle(parent!).overflow).toBe("visible");
    }
  });
});

describe("picture", () => {
  test.each(variants)("a picture that does not load closes its gap in a %s", async (variant) => {
    await inPlace(1000, <StoryTeaser title={title} variant={variant} picture={image({ src: lost })} />);
    await expect.poll(() => getComputedStyle(find("frame")).display).toBe("none");
    expect(boxOf("words").width).toBe(teaser().getBoundingClientRect().width);
    expect(boxOf("words").top).toBeCloseTo(teaser().getBoundingClientRect().top + (variant === "list" ? 13 : 0), 0);
  });

  test("it comes back when the picture changes to one that loads", async () => {
    const screen = await render(<StoryTeaser title={title} picture={image({ src: lost })} />);
    await expect.poll(() => getComputedStyle(find("frame")).display).toBe("none");
    await screen.rerender(<StoryTeaser title={title} picture={image()} />);
    await expect.poll(() => getComputedStyle(find("frame")).display).toBe("block");
  });

  test("a picture that is added later can also be missing", async () => {
    const screen = await render(<StoryTeaser title={title} />);
    await screen.rerender(<StoryTeaser title={title} picture={image({ src: lost })} />);
    await expect.poll(() => getComputedStyle(find("frame")).display).toBe("none");
  });

  test("a broken portrait in the small line does not hide the picture", async () => {
    await render(<StoryTeaser title={title} picture={image()} details={<img src={lost} alt="Ines Calloway" />} />);
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(getComputedStyle(find("frame")).display).toBe("block");
  });

  test.each<[string, ReactNode, number]>([
    ["numbers", image(), 1.5],
    ["words", image({ width: "300", height: "100" }), 3],
    [
      "an image in a picture element",
      <picture key="1">
        <source srcSet={wide} width={100} height={100} />
        {image()}
      </picture>,
      1.5,
    ],
    [
      "a file that Next.js imported",
      image({ src: { src: wide, width: 50, height: 100 } as never, width: undefined }),
      0.5,
    ],
    ["a width without a number", image({ width: "100%", height: "auto" }), 1],
    ["no picture", undefined, 1],
  ])("the server knows its shape from %s", (_, picture, expected) => {
    const html = renderToString(<StoryTeaser title={title} picture={picture} />);
    expect(Number(html.match(/--np-story-ratio:([\d.]+)/)?.[1])).toBe(expected);
  });

  test("without a width and height, its shape is measured when it loads", async () => {
    await render(<StoryTeaser title={title} picture={image({ width: undefined, height: undefined })} />);
    await expect.poll(ratio).toBe(1.5);
  });
});

describe("lead and opinion", () => {
  test.each<[StoryTeaserVariant, number, number]>([
    ["lead", 0, 700],
    ["opinion", 700, 0],
  ])("a %s puts the picture and the words side by side, edge to edge", async (variant, frame, words) => {
    await inPlace(1200, <StoryTeaser title={title} variant={variant} picture={image()} />);
    const { left, width, height } = teaser().getBoundingClientRect();
    expect(width).toBe(1200);
    expect(boxOf("frame").left - left).toBeCloseTo(frame && 700, 0);
    expect(boxOf("words").left - left).toBeCloseTo(words && 700, 0);
    expect(boxOf("frame").height).toBeCloseTo(height, 0);
    expect(boxOf("words").height).toBeCloseTo(height, 0);
  });

  test.each<[StoryTeaserVariant, string, string]>([
    ["lead", "frame", "words"],
    ["opinion", "words", "frame"],
  ])("in a narrow place a %s has its %s above its %s", async (variant, first, second) => {
    await inPlace(390, <StoryTeaser title={title} variant={variant} picture={image()} />);
    expect(boxOf(first).bottom).toBeCloseTo(boxOf(second).top, 0);
    expect(boxOf("frame").width).toBe(390);
    expect(boxOf("frame").height).toBeGreaterThanOrEqual(239);
  });

  test("a tall picture is cropped to a square in a narrow place", async () => {
    await inPlace(390, <StoryTeaser title={title} variant="lead" picture={image({ width: 200, height: 400 })} />);
    expect(boxOf("frame").height).toBeCloseTo(390, 0);
  });

  test("more words than picture make both sides taller", async () => {
    await inPlace(
      900,
      <StoryTeaser title={title} variant="lead" picture={image()} summary={"Cut into wood by hand. ".repeat(60)} />,
    );
    expect(boxOf("words").height).toBeGreaterThan(740);
    expect(teaser().querySelector("img")!.getBoundingClientRect().height).toBeCloseTo(boxOf("words").height, 0);
  });

  test("the block colour can be chosen, and the other two have none", async () => {
    const screen = await render(<StoryTeaser title={title} variant="lead" block="blue" />);
    const color = () => getComputedStyle(find("words")).backgroundColor;
    expect(color()).toBe("rgb(169, 200, 247)");
    await screen.rerender(<StoryTeaser title={title} variant="lead" />);
    expect(color()).toBe("rgb(247, 207, 29)");
    await screen.rerender(<StoryTeaser title={title} variant="list" block="blue" />);
    expect(color()).toBe("rgba(0, 0, 0, 0)");
  });
});

describe("look", () => {
  test.each([
    ["default", "light", "rgb(23, 23, 23)", "rgb(91, 91, 88)"],
    ["default", "dark", "rgb(242, 241, 238)", "rgb(171, 170, 165)"],
    ["bevy", "light", "rgb(26, 26, 28)", "rgb(92, 93, 98)"],
  ])("%s theme, %s", async (theme, scheme, ink, soft) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <StoryTeaser title={title} summary="Cut into wood." details="By Ines Calloway" />
      </div>,
    );
    expect(getComputedStyle(link().element()).color).toBe(ink);
    expect(getComputedStyle(find("summary")).color).toBe(ink);
    expect(getComputedStyle(find("details")).color).toBe(soft);
  });

  test.each(variants)("long words wrap in a %s, also with text twice as large", async (variant) => {
    document.documentElement.style.fontSize = "200%";
    await inPlace(
      288,
      <StoryTeaser
        title={<a href="#long">Donaudampfschifffahrtsgesellschaft</a>}
        variant={variant}
        picture={image()}
        summary="Donaudampfschifffahrtsgesellschaft"
        details="Donaudampfschifffahrtsgesellschaft"
      />,
    );
    expect(teaser().scrollWidth).toBeLessThanOrEqual(288);
    expect(find("words").scrollWidth).toBeLessThanOrEqual(find("words").clientWidth);
    document.documentElement.style.fontSize = "";
  });

  test("a site's own style is kept beside the shape of the picture", async () => {
    const ref = createRef<HTMLElement>();
    await render(<StoryTeaser ref={ref} title={title} picture={image()} style={{ marginTop: 7 }} />);
    expect(ref.current).toBe(teaser());
    expect(teaser().style.marginTop).toBe("7px");
    expect(ratio()).toBe(1.5);
  });
});

test("the server's HTML is complete, and starts in the browser without a mismatch", async () => {
  const onError = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  const app = (
    <StoryTeaser title={title} variant="lead" picture={image()} summary="Cut into wood." details="By Ines Calloway">
      <Button>Save</Button>
    </StoryTeaser>
  );
  container.innerHTML = renderToString(app);
  expect(find("frame").getBoundingClientRect().height).toBeGreaterThan(100);
  expect(middleOf(find("frame"))).toBe(link().element());
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(onError).not.toHaveBeenCalled();
  root.unmount();
  container.remove();
});
