import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Text } from "../text/index.ts";
import { Spinner } from "./index.ts";

const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const boxOf = (selector: string) => find(selector).getBoundingClientRect();
const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

describe("what a screen reader gets", () => {
  test("the words once, a moment after their place is there", async () => {
    await render(<Spinner />);
    const status = page.getByRole("status").element();
    expect(status).toHaveTextContent("");
    await expect.element(page.getByRole("status")).toHaveTextContent("Loading…");
    expect(page.getByRole("status").element()).toBe(status);
    expect(find(".np-spinner-words")).toHaveAttribute("aria-hidden", "true");
    expect(find(".np-spinner-art")).toHaveAttribute("aria-hidden", "true");
  });

  test("nothing when the wait is short", async () => {
    const { rerender } = await render(<Spinner />);
    const status = page.getByRole("status").element();
    const changes: MutationRecord[] = [];
    const observer = new MutationObserver((records) => changes.push(...records));
    observer.observe(status, { childList: true, characterData: true, subtree: true });
    await wait(50);
    await rerender(<p>Three prints found.</p>);
    await wait(400);
    observer.disconnect();
    expect(changes).toEqual([]);
  });

  test("the words are in the HTML of the server, and come again once React has started", async () => {
    const container = document.body.appendChild(document.createElement("div"));
    const app = <Spinner loadingText="Searching…" />;
    container.innerHTML = renderToString(app);
    const status = container.querySelector("[role=status]")!;
    expect(status).toHaveTextContent("Searching…");

    const changes: string[] = [];
    const observer = new MutationObserver(() => changes.push(status.textContent));
    observer.observe(status, { childList: true, characterData: true, subtree: true });
    const root = hydrateRoot(container, app);
    await expect.poll(() => changes).toEqual(["", "Searching…"]);
    observer.disconnect();
    root.unmount();
    container.remove();
  });
});

describe("words", () => {
  test("can be replaced, on the page and for screen readers", async () => {
    await render(<Spinner loadingText="Laddar…" />);
    await expect.element(page.getByRole("status")).toHaveTextContent("Laddar…");
    expect(find(".np-spinner-words")).toHaveTextContent("Laddar…");
    expect(document.body).not.toHaveTextContent("Loading");
  });

  test("stand beside the shapes and below the print", async () => {
    const { rerender } = await render(<Spinner />);
    expect(boxOf(".np-spinner-words").left).toBeGreaterThan(boxOf(".np-spinner-art").right);
    await rerender(<Spinner variant="print" />);
    expect(boxOf(".np-spinner-words").top).toBeGreaterThan(boxOf(".np-spinner-art").bottom);
    expect(boxOf(".np-spinner-words").left).toBe(boxOf(".np-spinner-art").left);
  });

  test("can be left to screen readers", async () => {
    await render(<Spinner hideText />);
    expect(boxOf(".np-spinner-words").width).toBe(1);
    expect(boxOf(".np-spinner").width).toBeCloseTo(boxOf(".np-spinner-art").width, 0);
    await expect.element(page.getByRole("status")).toHaveTextContent("Loading…");
  });

  test.each(["shapes", "print"] as const)("long ones stay inside a narrow place with %s", async (variant) => {
    await render(
      <div id="place" style={{ width: 120 }}>
        <Spinner variant={variant} loadingText="Ausstellungseröffnungseinladungskarten" />
      </div>,
    );
    expect(find("#place").scrollWidth).toBe(120);
  });
});

describe("size", () => {
  test("the shapes are as high as the line of text around them", async () => {
    await render(
      <>
        <Text size="reading">
          <Spinner />
        </Text>
        <Text size="small">
          <Spinner />
        </Text>
      </>,
    );
    const [reading, small] = [...document.querySelectorAll<HTMLElement>(".np-spinner")].map((spinner) => ({
      art: spinner.querySelector(".np-spinner-art")!.getBoundingClientRect(),
      line: Number.parseFloat(getComputedStyle(spinner).lineHeight),
    }));
    expect(reading!.art.height).toBeCloseTo(reading!.line, 0);
    expect(small!.art.height).toBeCloseTo(small!.line, 0);
    expect(reading!.art.height).toBeGreaterThan(small!.art.height);
    expect(small!.art.width).toBeCloseTo(small!.art.height, 0);
  });

  test("a print is 96px, and a site can choose another size", async () => {
    const { rerender } = await render(<Spinner variant="print" />);
    expect(boxOf(".np-spinner-art")).toMatchObject({ width: 96, height: 96 });
    await rerender(<Spinner variant="print" style={{ "--np-spinner-size": "48px" } as object} />);
    expect(boxOf(".np-spinner-art")).toMatchObject({ width: 48, height: 48 });
    await rerender(<Spinner style={{ "--np-spinner-size": "64px" } as object} />);
    expect(boxOf(".np-spinner-art")).toMatchObject({ width: 64, height: 64 });
  });
});

describe("time", () => {
  const animations = () => document.getAnimations() as CSSAnimation[];
  const goTo = (time: number) => {
    for (const animation of animations()) {
      animation.pause();
      animation.currentTime = 300 + time;
    }
  };

  test("a short wait shows nothing, but keeps the place free", async () => {
    await render(<Spinner />);
    expect(getComputedStyle(find(".np-spinner-art")).visibility).toBe("hidden");
    expect(boxOf(".np-spinner").height).toBeGreaterThan(10);
    await expect.poll(() => getComputedStyle(find(".np-spinner-art")).visibility).toBe("visible");
  });

  test("a site can choose its own wait", async () => {
    await render(
      <div style={{ "--np-spinner-delay": "60s" } as object}>
        <Spinner variant="print" />
      </div>,
    );
    expect(getComputedStyle(find(".np-spinner-art")).animationDelay).toBe("60s");
    expect(getComputedStyle(find(".np-spinner-bar")).animationDelay).toBe("60s");
  });

  test("the shapes end where they started, and stand in five pictures on the way", async () => {
    await render(<Spinner />);
    const pieces = [...document.querySelectorAll(".np-spinner-art path")];
    const pictureAt = (time: number) => {
      goTo(time);
      return pieces
        .map((piece) => {
          const { a, b } = new DOMMatrix(getComputedStyle(piece).transform);
          return (Math.round((Math.atan2(b, a) * 180) / Math.PI / 90) + 4) % 4;
        })
        .join("");
    };
    expect([0, 950, 1900, 2950, 3950, 4999].map(pictureAt)).toEqual(["2121", "2222", "1212", "0303", "3030", "2121"]);
  });

  test.each(["shapes", "print"] as const)("moving %s never make the page wider", async (variant) => {
    await render(
      <div id="place" style={{ width: 96, overflow: "auto" }}>
        <Spinner variant={variant} hideText style={{ "--np-spinner-size": "96px" } as object} />
      </div>,
    );
    for (const time of [0, 400, 600, 1200, 1400, 2400, 3400]) {
      goTo(time);
      expect(find("#place").scrollWidth).toBe(96);
    }
  });

  test("a print gets three colours, is wiped away, and the next one starts", async () => {
    await render(<Spinner variant="print" />);
    const coversAt = (time: number) => {
      goTo(time);
      return [...document.querySelectorAll(".np-spinner-print")].map((print) =>
        [print, ...print.querySelectorAll("svg")].map((part) =>
          /^inset\((0px|0%)( 0px| 0%)*\)$/.test(getComputedStyle(part).clipPath) ? 1 : 0,
        ),
      );
    };
    expect(coversAt(1200)[0]).toEqual([1, 1, 0, 0]);
    expect(coversAt(2400)[0]).toEqual([1, 1, 1, 0]);
    expect(coversAt(3800)[0]).toEqual([1, 1, 1, 1]);
    expect(coversAt(5050)[0]![0]).toBe(0);
    expect(coversAt(8800)).toEqual([
      [0, 1, 1, 1],
      [1, 1, 1, 1],
    ]);
  });

  test("the bar passes at most once a second, so nothing flashes", async () => {
    await render(<Spinner variant="print" />);
    const bar = animations().find(({ animationName }) => animationName === "np-spinner-bar")!;
    expect(bar.effect!.getComputedTiming()).toMatchObject({ duration: 5000, iterations: Infinity });
  });
});

describe("colour", () => {
  const colours = () => ["ink", "line", "block"].map((name) => getComputedStyle(find(`.np-spinner-${name}`)).fill);

  test.each([
    ["default", "light", ["rgb(23, 23, 23)", "rgb(207, 205, 199)", "rgb(247, 207, 29)"]],
    ["default", "dark", ["rgb(242, 241, 238)", "rgb(65, 65, 63)", "rgb(247, 207, 29)"]],
    ["bevy", "light", ["rgb(26, 26, 28)", "rgb(214, 215, 218)", "rgb(228, 229, 231)"]],
  ])("comes from the %s theme, %s", async (theme, scheme, expected) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Spinner />
      </div>,
    );
    expect(colours()).toEqual(expected);
  });

  test("can be the colour of a category, and the ink stays", async () => {
    await render(
      <div data-np-scheme="dark">
        <Spinner variant="print" block="blue" />
      </div>,
    );
    expect(colours()).toEqual(["rgb(242, 241, 238)", "rgb(65, 65, 63)", "rgb(169, 200, 247)"]);
  });

  test("on a block, white takes the place of the colour", async () => {
    await render(
      <div data-np-block="blue">
        <Spinner block="blue" />
      </div>,
    );
    expect(colours()[2]).toBe("rgb(255, 255, 255)");
  });
});
