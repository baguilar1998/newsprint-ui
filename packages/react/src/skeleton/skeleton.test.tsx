import { type ReactNode, Suspense, use } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { ArtworkLabel } from "../artwork-label/index.ts";
import { Button } from "../button/index.ts";
import { Figure } from "../figure/index.ts";
import { Heading } from "../heading/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { Text } from "../text/index.ts";
import { Skeleton, SkeletonGroup } from "./index.ts";

const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const boxOf = (selector: string) => find(selector).getBoundingClientRect();
const barOf = (line: Element) => getComputedStyle(line, "::before");
const linesOf = () => [...document.querySelectorAll(".np-skeleton-line")];

function LateStory({ words }: { words: Promise<string> }) {
  return <p>{use(words)}</p>;
}

describe("words", () => {
  test("one line, or as many as you ask for", async () => {
    const { rerender } = await render(<Skeleton />);
    expect(linesOf()).toHaveLength(1);
    await rerender(<Skeleton lines={4} />);
    expect(linesOf()).toHaveLength(4);
  });

  test("the last line is shorter", async () => {
    await render(
      <div style={{ width: 200 }}>
        <Skeleton lines={3} />
      </div>,
    );
    expect(linesOf().map((line) => barOf(line).width)).toEqual(["200px", "200px", "120px"]);
  });

  test.each<[string, (children: ReactNode) => ReactNode]>([
    ["a large heading", (children) => <Heading size="title">{children}</Heading>],
    ["a small heading", (children) => <Heading level={3}>{children}</Heading>],
    ["reading text", (children) => <Text>{children}</Text>],
    ["small text", (children) => <Text size="small">{children}</Text>],
  ])("takes the same height as the words in %s", async (_, inside) => {
    const { rerender } = await render(
      <div id="place">
        {inside(
          <>
            One
            <br />
            Two
          </>,
        )}
      </div>,
    );
    const words = boxOf("#place").height;
    await rerender(<div id="place">{inside(<Skeleton lines={2} />)}</div>);
    expect(boxOf("#place").height).toBeCloseTo(words, 0);
  });
});

describe("a picture", () => {
  test("keeps its shape in a narrow place, and is never larger than its size", async () => {
    const { rerender } = await render(
      <div style={{ width: 300 }}>
        <Skeleton width={600} height={400} />
      </div>,
    );
    expect(boxOf(".np-skeleton")).toMatchObject({ width: 300, height: 200 });
    await rerender(
      <div style={{ width: 900 }}>
        <Skeleton width={600} height={400} />
      </div>,
    );
    expect(boxOf(".np-skeleton")).toMatchObject({ width: 600, height: 400 });
  });

  test("has no lines", async () => {
    await render(<Skeleton width={600} height={400} lines={3} />);
    expect(linesOf()).toHaveLength(0);
  });

  const art = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900"><path d="M0 0h600v900z"/></svg>`,
  )}`;
  const image = <img src={art} width={600} height={900} alt="" />;
  const skeleton = <Skeleton width={600} height={900} />;

  test.each<[string, (picture: ReactNode) => ReactNode]>([
    ["a teaser", (picture) => <StoryTeaser title="High tide" picture={picture} />],
    ["a row", (picture) => <StoryTeaser variant="list" title="High tide" picture={picture} />],
    ["a lead", (picture) => <StoryTeaser variant="lead" title="High tide" picture={picture} />],
    ["an opinion", (picture) => <StoryTeaser variant="opinion" title="High tide" picture={picture} />],
    ["a figure", (picture) => <Figure>{picture}</Figure>],
    ["a full figure", (picture) => <Figure width="full">{picture}</Figure>],
  ])("takes the same place as the image in %s", async (_, inside) => {
    await page.viewport(1280, 900);
    const { rerender } = await render(<div style={{ width: 1200 }}>{inside(image)}</div>);
    await document.images[0]!.decode();
    const real = boxOf("img");
    await rerender(<div style={{ width: 1200 }}>{inside(skeleton)}</div>);
    const placeholder = boxOf(".np-skeleton");
    for (const side of ["left", "top", "width", "height"] as const) {
      expect(placeholder[side], side).toBeCloseTo(real[side], 0);
    }
  });

  test("a tall one in an artwork label is as large as the image looks there", async () => {
    await page.viewport(1280, 900);
    await render(
      <div style={{ width: 1200 }}>
        <ArtworkLabel title="High tide" picture={skeleton} />
      </div>,
    );
    const placeholder = boxOf(".np-skeleton");
    const place = boxOf(".np-artwork-label-picture");
    expect(placeholder.height).toBeCloseTo(800, 0);
    expect(placeholder.width).toBeCloseTo(800 * (600 / 900), 0);
    expect(placeholder.left - place.left).toBeCloseTo(place.right - placeholder.right, 0);
  });
});

describe("what a screen reader gets", () => {
  test("a skeleton alone is not there", async () => {
    await render(<Skeleton />);
    expect(find(".np-skeleton")).toHaveAttribute("aria-hidden", "true");
  });

  test("a group says that it is loading, a moment after its place is there", async () => {
    await render(
      <SkeletonGroup>
        <Skeleton />
      </SkeletonGroup>,
    );
    const status = page.getByRole("status").element();
    expect(status).toHaveTextContent("");
    await expect.element(page.getByRole("status")).toHaveTextContent("Loading…");
    expect(page.getByRole("status").element()).toBe(status);
    expect(status.getBoundingClientRect().width).toBe(1);
  });

  test("the words can be replaced", async () => {
    await render(<SkeletonGroup loadingText="Laddar…" />);
    await expect.element(page.getByRole("status")).toHaveTextContent("Laddar…");
  });

  test("only those words, and nothing in the group can be reached", async () => {
    await render(
      <SkeletonGroup>
        <StoryTeaser title={<Skeleton />} />
        <Button>Save</Button>
      </SkeletonGroup>,
    );
    expect(page.getByRole("heading").elements()).toHaveLength(0);
    expect(page.getByRole("button").elements()).toHaveLength(0);
    find("button").focus();
    expect(document.activeElement).toBe(document.body);
  });

  test("the words are in the HTML of the server, and come again once React has started", async () => {
    const container = document.body.appendChild(document.createElement("div"));
    const app = <SkeletonGroup loadingText="Loading stories…" />;
    container.innerHTML = renderToString(app);
    const status = container.querySelector("[role=status]")!;
    expect(status).toHaveTextContent("Loading stories…");

    const changes: string[] = [];
    const observer = new MutationObserver(() => changes.push(status.textContent));
    observer.observe(status, { childList: true, characterData: true, subtree: true });
    const root = hydrateRoot(container, app);
    await expect.poll(() => changes).toEqual(["", "Loading stories…"]);
    observer.disconnect();
    root.unmount();
    container.remove();
  });
});

describe("time", () => {
  test("a short wait shows nothing, but keeps the place free", async () => {
    await render(<Skeleton />);
    const { visibility } = getComputedStyle(find(".np-skeleton"));
    expect(visibility).toBe("hidden");
    expect(boxOf(".np-skeleton").height).toBeGreaterThan(10);
    await expect.poll(() => getComputedStyle(find(".np-skeleton")).visibility).toBe("visible");
  });

  test("a site can choose its own wait", async () => {
    await render(
      <div style={{ "--np-skeleton-delay": "60s" } as object}>
        <Skeleton />
      </div>,
    );
    expect(getComputedStyle(find(".np-skeleton")).animationDelay).toBe("60s, 60s");
  });

  test("after that it fades out and in, slowly, for as long as it is there", async () => {
    await render(<Skeleton lines={3} />);
    const running = () => document.getAnimations() as CSSAnimation[];
    await expect.poll(() => running().map(({ animationName }) => animationName)).toEqual(["np-skeleton-pulse"]);
    const [pulse] = running();
    expect(pulse!.effect!.getComputedTiming()).toMatchObject({ duration: 2000, iterations: Infinity });
    pulse!.pause();
    const opacityAt = (time: number) => {
      pulse!.currentTime = 300 + time;
      return Number(getComputedStyle(find(".np-skeleton")).opacity);
    };
    expect([0, 1000, 2000].map(opacityAt)).toEqual([1, 0.4, 1]);
  });

  test("works as the fallback of Suspense, and leaves nothing behind", async () => {
    let arrive = (_: string) => {};
    const words = new Promise<string>((resolve) => {
      arrive = resolve;
    });
    await render(
      <Suspense
        fallback={
          <SkeletonGroup>
            <Skeleton />
          </SkeletonGroup>
        }
      >
        <LateStory words={words} />
      </Suspense>,
    );
    await expect.element(page.getByRole("status")).toHaveTextContent("Loading…");
    arrive("High tide");
    await expect.element(page.getByText("High tide")).toBeVisible();
    expect(document.querySelector("[class^=np-skeleton]")).toBeNull();
  });
});

describe("colour", () => {
  test.each([
    ["default", "light", "rgb(207, 205, 199)", "rgb(236, 235, 231)"],
    ["default", "dark", "rgb(65, 65, 63)", "rgb(34, 34, 33)"],
    ["bevy", "light", "rgb(214, 215, 218)", "rgb(228, 229, 231)"],
  ])("words are the line colour and pictures the wall in the %s theme, %s", async (theme, scheme, line, wall) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Skeleton />
        <Skeleton width={30} height={20} />
      </div>,
    );
    expect(barOf(linesOf()[0]!).backgroundColor).toBe(line);
    expect(getComputedStyle(find(".np-skeleton-picture")).backgroundColor).toBe(wall);
  });
});

test("the types stop a picture with only one of its sizes", () => {
  // @ts-expect-error: it needs a height
  const wide = <Skeleton width={320} />;
  // @ts-expect-error: it needs a width
  const high = <Skeleton height={200} />;
  expect([wide, high]).toHaveLength(2);
});
