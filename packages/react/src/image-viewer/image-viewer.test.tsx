import { type ReactNode, useRef } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { ArticleText } from "../article-text/index.ts";
import { Button } from "../button/index.ts";
import { Carousel } from "../carousel/index.ts";
import { Figure } from "../figure/index.ts";
import { fruit, hills, quilt, stair } from "./examples/art.ts";
import OtherLanguage from "./examples/other-language.tsx";
import { ImageViewer, ImageViewerPicture, type ImageViewerProps } from "./index.ts";

const html = document.documentElement;
const button = (name: string) => page.getByRole("button", { name, exact: true });
const viewer = () => page.getByRole("dialog");
const element = () => document.querySelector("dialog")!;
const stage = () => document.querySelector<HTMLElement>(".np-image-viewer-stage")!;
const sheet = () => document.querySelector<HTMLElement>(".np-image-viewer-sheet")!;
const shownPicture = () => [...stage().querySelectorAll("img")].at(-1)!;
const count = () => document.querySelector(".np-image-viewer-count");
const spoken = () => document.querySelector(".np-image-viewer-moves [aria-live]")!;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const settle = () => Promise.allSettled(document.getAnimations().map(({ finished }) => finished));
const middle = (target: Element) => {
  const { left, top, width, height } = target.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
};
const level = () => {
  const ratio = hills.width / hills.height;
  const whole = Math.min(stage().offsetWidth, stage().offsetHeight * ratio);
  return sheet().getBoundingClientRect().width / whole;
};

beforeEach(() => page.viewport(1000, 700));
afterEach(async () => {
  html.style.fontSize = "";
  await page.viewport(414, 896);
});

const works = [
  { name: "Two hills", caption: "The valley.", art: hills },
  { name: "A crooked stair", caption: "Up to the studio.", art: stair },
  { name: "Squares and triangles", caption: "A quilt.", art: quilt },
];

const figures = works.map(({ name, caption, art }) => (
  <Figure key={name} caption={caption} credit="Ruth Abara">
    <ImageViewerPicture>
      <img {...art} alt={name} />
    </ImageViewerPicture>
  </Figure>
));

const Several = (props: ImageViewerProps) => (
  <ImageViewer label="A day in the studio" {...props}>
    {props.children ?? figures}
  </ImageViewer>
);

const One = ({ children, ...props }: ImageViewerProps) => (
  <ImageViewer {...props}>
    {children ?? (
      <ImageViewerPicture>
        <img {...hills} alt="Two hills" style={{ width: 400 }} />
      </ImageViewerPicture>
    )}
  </ImageViewer>
);

function OwnButton() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Several ref={ref} />
      <Button onClick={() => ref.current?.showModal()}>See all</Button>
    </>
  );
}
const Changing = ({ late }: { late: boolean }) => (
  <ImageViewer>
    {late && figures[1]}
    {figures[0]}
    <div hidden>{figures[2]}</div>
    <Figure caption="Lost.">
      <ImageViewerPicture>
        <img src="data:," alt="Lost" />
      </ImageViewerPicture>
    </Figure>
  </ImageViewer>
);
const Larger = ({ src }: { src: string }) => (
  <One>
    <Figure caption="The stair.">
      <ImageViewerPicture large={<img src={src} width={2100} height={3000} alt="Every step of the stair" />}>
        <img {...stair} alt="A crooked stair" />
      </ImageViewerPicture>
    </Figure>
  </One>
);

const openAt = async (name: string) => {
  await button(`Look closer ${name}`).click();
  await expect.element(viewer()).toBeVisible();
  await expect.poll(() => stage()?.querySelector("img")?.complete).toBe(true);
  await settle();
};

const press = (key: string) => userEvent.keyboard(`{${key}}`);

describe("on the page", () => {
  test("each picture keeps its description, and its button has a name of its own", async () => {
    await render(<Several />);
    for (const { name } of works) {
      await expect.element(page.getByRole("img", { name })).toBeVisible();
      await expect.element(button(`Look closer ${name}`)).toBeVisible();
      await expect.element(button(`Look closer ${name}`)).toHaveAttribute("aria-haspopup", "dialog");
    }
    await expect.element(viewer()).not.toBeInTheDocument();
    expect(element().querySelector("img")).toBeNull();
  });

  test.each(["in a figure", "alone"])("the button stands in the corner of a small picture, %s", async (place) => {
    const picture = (
      <ImageViewerPicture>
        <img src={hills.src} width={240} height={150} alt="Two hills" />
      </ImageViewerPicture>
    );
    await render(<ImageViewer>{place === "alone" ? picture : <Figure>{picture}</Figure>}</ImageViewer>);
    const image = page.getByRole("img").element().getBoundingClientRect();
    const corner = button("Look closer Two hills").element().getBoundingClientRect();
    expect(image.width).toBe(240);
    expect(corner.right).toBeCloseTo(image.right, 0);
    expect(corner.bottom).toBeCloseTo(image.bottom, 0);
  });

  test("the picture keeps its size in a figure and in a carousel", async () => {
    const pictures = (inViewer: boolean) =>
      works.map(({ name, art }) => (
        <Figure key={name}>
          {inViewer ? (
            <ImageViewerPicture>
              <img {...art} alt={name} />
            </ImageViewerPicture>
          ) : (
            <img {...art} alt={name} />
          )}
        </Figure>
      ));
    const groups = (inViewer: boolean) => (
      <div>
        <div style={{ width: 300 }}>{pictures(inViewer)}</div>
        <Carousel label="Row">{pictures(inViewer)}</Carousel>
        <Carousel label="One" layout="one">
          {pictures(inViewer)}
        </Carousel>
        <Figure width="full">{(pictures(inViewer)[0] as { props: { children: ReactNode } }).props.children}</Figure>
      </div>
    );
    const { container } = await render(
      <>
        {groups(false)}
        <ImageViewer>{groups(true)}</ImageViewer>
      </>,
    );
    await Promise.all([...container.querySelectorAll("img")].map((image) => image.decode()));
    const sizes = (group: Element) =>
      [...group.querySelectorAll("img")].map((image) => {
        const { width, height } = image.getBoundingClientRect();
        return [Math.round(width), Math.round(height)];
      });
    const [plain, viewable] = [...container.children].filter(({ tagName }) => tagName === "DIV");
    expect(sizes(viewable!)).toEqual(sizes(plain!));
  });

  test("a link around the picture still goes to its page", async () => {
    await render(
      <One>
        <ImageViewerPicture>
          <a href="#wave">
            <img {...hills} alt="Two hills" />
          </a>
        </ImageViewerPicture>
      </One>,
    );
    await page.getByRole("link").click();
    await expect.poll(() => location.hash).toBe("#wave");
    await expect.element(viewer()).not.toBeInTheDocument();
    history.replaceState(null, "", " ");
  });

  test("says what is wrong when it has no viewer around it", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    await expect(render(<ImageViewerPicture />)).rejects.toThrow("only works inside ImageViewer");
    vi.restoreAllMocks();
  });
});

describe("opening and closing", () => {
  test.each([
    ["the button", () => button("Look closer A crooked stair").click()],
    ["the picture", () => page.getByRole("img", { name: "A crooked stair" }).click({ position: { x: 20, y: 20 } })],
    [
      "the keyboard",
      async () => {
        (button("Look closer A crooked stair").element() as HTMLElement).focus();
        await press("Enter");
      },
    ],
  ])("%s opens the viewer at that picture, and focus comes back", async (_, open) => {
    const onClose = vi.fn();
    await render(<Several onClose={onClose} />);
    await open();
    await expect.element(viewer()).toBeVisible();
    expect(element().matches(":modal")).toBe(true);
    await expect.element(viewer()).toHaveAccessibleName("A day in the studio");
    await expect.element(page.getByRole("heading", { name: "A day in the studio" })).toHaveFocus();
    expect(shownPicture().alt).toBe("A crooked stair");
    expect(count()).toHaveTextContent("2 of 3");
    expect(element().querySelector("figcaption")).toHaveTextContent("Up to the studio. Ruth Abara");
    await press("Escape");
    await expect.element(viewer()).not.toBeInTheDocument();
    await expect.element(button("Look closer A crooked stair")).toHaveFocus();
    await expect.poll(() => onClose).toHaveBeenCalledTimes(1);
    await expect.poll(() => element().querySelector("img")).toBeNull();
  });

  test("a button of your own opens it at the first picture", async () => {
    await render(<OwnButton />);
    await button("See all").click();
    await expect.poll(count).toHaveTextContent("1 of 3");
    await button("Close").click();
    await expect.element(button("See all")).toHaveFocus();
  });

  test("it covers the whole window, also inside an article", async () => {
    await render(
      <ArticleText>
        <Several />
      </ArticleText>,
    );
    await openAt("Two hills");
    expect(element().getBoundingClientRect()).toMatchObject({ left: 0, top: 0, width: 1000, height: 700 });
    expect(getComputedStyle(element().querySelector("figcaption")!).fontSize).toBe("15px");
  });

  test("it can have a dark wall on a light page", async () => {
    await render(<Several {...{ "data-np-scheme": "dark" }} />);
    await openAt("Two hills");
    expect(getComputedStyle(element()).backgroundColor).toBe("rgb(34, 34, 33)");
    expect(getComputedStyle(button("Close").element()).color).toBe("rgb(242, 241, 238)");
  });

  test("every word can be replaced, and the arrows trade places from right to left", async () => {
    await render(<OtherLanguage />);
    await button("انظر عن قرب ثلاث فواكه على طاولة.").click();
    for (const name of ["إغلاق", "تكبير", "تصغير", "الصورة السابقة", "الصورة التالية"]) {
      await expect.element(button(name)).toBeVisible();
    }
    expect(count()).toHaveTextContent("1 من 2");
    expect(middle(button("الصورة التالية").element()).x).toBeLessThan(middle(button("الصورة السابقة").element()).x);
    await press("ArrowRight");
    expect(count()).toHaveTextContent("1 من 2");
    await press("ArrowLeft");
    await expect.poll(count).toHaveTextContent("2 من 2");
  });
});

describe("several pictures", () => {
  test("the buttons go to the next and the previous one, and stop at the ends with their focus", async () => {
    await render(<Several />);
    await openAt("Two hills");
    const [previous, next] = [button("Previous picture"), button("Next picture")];
    await expect.element(previous).toHaveAttribute("aria-disabled", "true");
    expect(spoken().textContent).toBe("1 of 3");
    (next.element() as HTMLElement).focus();
    await press("Enter");
    await expect.poll(() => spoken().textContent).toBe("2 of 3. A crooked stair");
    await press("Enter");
    await press("Enter");
    await expect.poll(() => spoken().textContent).toBe("3 of 3. Squares and triangles");
    await expect.element(next).toHaveAttribute("aria-disabled", "true");
    await expect.element(next).toHaveFocus();
    await previous.click();
    await expect.poll(() => shownPicture().alt).toBe("A crooked stair");
  });

  test("the arrow keys do the same, also after a click on the picture", async () => {
    await render(<Several />);
    await openAt("Two hills");
    await press("ArrowRight");
    await expect.poll(count).toHaveTextContent("2 of 3");
    await userEvent.click(stage(), { position: { x: 500, y: 200 } });
    await press("ArrowRight");
    await expect.poll(count).toHaveTextContent("3 of 3");
    await press("ArrowRight");
    await userEvent.keyboard("{Alt>}{ArrowLeft}{/Alt}");
    expect(count()).toHaveTextContent("3 of 3");
    await press("ArrowLeft");
    await expect.poll(count).toHaveTextContent("2 of 3");
  });

  test("they come in the order of the page, without the ones that are missing or hidden", async () => {
    const { rerender } = await render(<Changing late={false} />);
    await rerender(<Changing late />);
    await expect.poll(() => document.querySelector('[alt="Lost"]')!.getClientRects().length).toBe(0);
    await openAt("Two hills");
    expect(count()).toHaveTextContent("2 of 2");
    await press("ArrowLeft");
    await expect.poll(() => shownPicture().alt).toBe("A crooked stair");
  });

  test("one picture has no arrows and no count", async () => {
    await render(<One />);
    await openAt("Two hills");
    expect(count()).toBeNull();
    await expect.element(button("Next picture")).not.toBeInTheDocument();
    await press("ArrowRight");
    await expect.element(viewer()).toBeVisible();
  });
});

describe("zoom", () => {
  test("the whole picture shows first, uncropped and as large as fits", async () => {
    await render(<Several />);
    for (const { name, art } of works) {
      await openAt(name);
      const { width, height, left, right, top, bottom } = shownPicture().getBoundingClientRect();
      const room = stage().getBoundingClientRect();
      expect(width / height).toBeCloseTo(art.width / art.height, 1);
      expect(Math.min(room.width - width, room.height - height)).toBeCloseTo(0, 0);
      expect(left).toBeGreaterThanOrEqual(room.left - 1);
      expect(right).toBeLessThanOrEqual(room.right + 1);
      expect(top).toBeGreaterThanOrEqual(room.top - 1);
      expect(bottom).toBeLessThanOrEqual(room.bottom + 1);
      await press("Escape");
      await expect.element(viewer()).not.toBeInTheDocument();
    }
  });

  test("the buttons zoom in and out around the middle, and stop at the ends", async () => {
    await render(<One />);
    await openAt("Two hills");
    const [zoomIn, zoomOut] = [button("Zoom in"), button("Zoom out")];
    await expect.element(zoomOut).toHaveAttribute("aria-disabled", "true");
    await zoomIn.click();
    expect(level()).toBeCloseTo(1.5, 1);
    await zoomIn.click();
    expect(level()).toBeCloseTo(2.25, 1);
    expect(middle(sheet()).x).toBeCloseTo(500, -1);
    expect(Math.abs(middle(sheet()).y - middle(stage()).y)).toBeLessThan(10);
    for (let times = 0; times < 4; times++) (zoomIn.element() as HTMLElement).click();
    expect(level()).toBeCloseTo(6, 1);
    await expect.element(zoomIn).toHaveAttribute("aria-disabled", "true");
    for (let times = 0; times < 6; times++) (zoomOut.element() as HTMLElement).click();
    expect(level()).toBeCloseTo(1, 1);
    await expect.element(zoomOut).toHaveAttribute("aria-disabled", "true");
  });

  test("a double click brings its own spot closer, and another one shows the whole picture", async () => {
    await render(<One />);
    await openAt("Two hills");
    const place = { x: 300, y: 150 };
    const spot = () => {
      const { left, width } = sheet().getBoundingClientRect();
      return (stage().getBoundingClientRect().left + place.x - left) / width;
    };
    const before = spot();
    await userEvent.dblClick(stage(), { position: place });
    expect(level()).toBeCloseTo(2.5, 1);
    expect(spot()).toBeCloseTo(before, 1);
    await wait(500);
    await userEvent.dblClick(stage(), { position: place });
    expect(level()).toBeCloseTo(1, 1);
  });

  test("one press on a zoomed picture brings that spot to the middle", async () => {
    await render(<One />);
    await openAt("Two hills");
    await userEvent.click(stage(), { position: { x: 600, y: 300 } });
    expect(level()).toBeCloseTo(1, 1);
    await button("Zoom in").click();
    await button("Zoom in").click();
    const { scrollLeft, scrollTop } = stage();
    const { width, height } = stage().getBoundingClientRect();
    await userEvent.click(stage(), { position: { x: width / 2 + 100, y: height / 2 - 60 } });
    await expect.poll(() => Math.abs(stage().scrollLeft - scrollLeft - 100)).toBeLessThan(10);
    await expect.poll(() => Math.abs(stage().scrollTop - scrollTop + 60)).toBeLessThan(10);
  });

  test("the arrow keys move a zoomed picture, and never change it", async () => {
    await render(<Several />);
    await openAt("Two hills");
    for (let times = 0; times < 3; times++) await button("Zoom in").click();
    const { scrollLeft, scrollTop } = stage();
    await press("ArrowRight");
    expect(stage().scrollLeft).toBeGreaterThan(scrollLeft + 50);
    await press("ArrowDown");
    expect(stage().scrollTop).toBeGreaterThan(scrollTop + 30);
    for (let times = 0; times < 20; times++) await press("ArrowLeft");
    expect(stage().scrollLeft).toBe(0);
    expect(count()).toHaveTextContent("1 of 3");
  });

  test("another picture starts whole again", async () => {
    await render(<Several />);
    await openAt("Two hills");
    await button("Zoom in").click();
    await button("Next picture").click();
    await expect.element(button("Zoom out")).toHaveAttribute("aria-disabled", "true");
    expect(sheet().getBoundingClientRect().height).toBeLessThanOrEqual(stage().clientHeight + 1);
    await button("Zoom in").click();
    await press("Escape");
    await openAt("Two hills");
    await expect.element(button("Zoom out")).toHaveAttribute("aria-disabled", "true");
  });

  test("a mouse drags a zoomed picture, and letting go does not move it again", async () => {
    await render(<One />);
    await openAt("Two hills");
    for (let times = 0; times < 3; times++) await button("Zoom in").click();
    const { scrollLeft, scrollTop } = stage();
    await userEvent.dragAndDrop(stage(), stage(), {
      sourcePosition: { x: 500, y: 300 },
      targetPosition: { x: 380, y: 250 },
    });
    expect(Math.abs(stage().scrollLeft - scrollLeft - 120)).toBeLessThan(6);
    expect(Math.abs(stage().scrollTop - scrollTop - 50)).toBeLessThan(6);
    const after = stage().scrollLeft;
    await wait(300);
    expect(stage().scrollLeft).toBe(after);
  });

  test("the wheel zooms with Ctrl or Command, and the browser does not", async () => {
    await render(<One />);
    await openAt("Two hills");
    const turn = (init: WheelEventInit) => {
      const { x, y } = middle(stage());
      const event = new WheelEvent("wheel", { bubbles: true, cancelable: true, clientX: x, clientY: y, ...init });
      stage().firstElementChild!.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(turn({ deltaY: -100 })).toBe(false);
    expect(level()).toBeCloseTo(1, 1);
    expect(turn({ deltaY: -100, ctrlKey: true })).toBe(true);
    expect(level()).toBeCloseTo(1.35, 1);
    expect(turn({ deltaY: -100, metaKey: true })).toBe(true);
    expect(level()).toBeCloseTo(1.82, 1);
    for (let times = 0; times < 4; times++) turn({ deltaY: 100, ctrlKey: true });
    expect(level()).toBeCloseTo(1, 1);
  });

  test("a trackpad pinch in Safari zooms too", async () => {
    await render(<One />);
    await openAt("Two hills");
    const { x, y } = middle(stage());
    for (const [type, scale] of [
      ["gesturestart", 1],
      ["gesturechange", 2],
    ] as const) {
      const event = Object.assign(new Event(type, { bubbles: true, cancelable: true }), {
        scale,
        clientX: x,
        clientY: y,
      });
      stage().dispatchEvent(event);
      expect(event.defaultPrevented).toBe(true);
    }
    expect(level()).toBeCloseTo(2, 1);
  });

  test("Tab reaches the picture only when it is zoomed, and its focus shows", async () => {
    await render(<One />);
    await openAt("Two hills");
    // One way only: in WebKit on Linux, Tab does not come back once it has left the page.
    const walkFromClose = async () => {
      (button("Close").element() as HTMLElement).focus();
      const order: string[] = [];
      for (let step = 0; step < 3; step++) {
        await pressTab();
        const active = document.activeElement!;
        if (active === stage()) order.push("the picture");
        else if (active !== document.body && active !== element()) order.push(active.textContent!);
      }
      return order;
    };
    expect(await walkFromClose()).toEqual(["Zoom out", "Zoom in"]);
    await button("Zoom in").click();
    expect(await walkFromClose()).toEqual(["Zoom out", "Zoom in", "the picture"]);
    expect(getComputedStyle(stage()).outlineStyle).toBe("solid");
    await expect.element(page.getByRole("group", { name: "Pictures" })).toBeVisible();
  });
});

describe("files", () => {
  test("the larger file is only in the viewer", async () => {
    await render(<Larger src={quilt.src} />);
    expect(document.querySelector('img[width="2100"]')).toBeNull();
    await openAt("A crooked stair");
    await expect.poll(() => stage().querySelectorAll("img").length).toBe(1);
    expect(shownPicture().alt).toBe("Every step of the stair");
    expect(stage().querySelector('[role="status"]')).toBeNull();
  });

  test("while it loads, the picture of the page fills its place", async () => {
    await render(<Larger src="http://10.255.255.1/never.jpg" />);
    await button("Look closer A crooked stair").click();
    await expect.poll(() => stage()?.querySelectorAll("img").length).toBe(2);
    const [behind, large] = [...stage().querySelectorAll("img")];
    expect(behind!.closest("[aria-hidden]")).not.toBeNull();
    expect(behind!.getBoundingClientRect()).toEqual(large!.getBoundingClientRect());
    await expect.poll(() => stage().querySelector('[role="status"]')?.textContent).toBe("Loading the picture…");
  });

  test("when it is missing, the picture of the page takes its place", async () => {
    await render(<Larger src="data:," />);
    await openAt("A crooked stair");
    await expect.poll(() => shownPicture().alt).toBe("A crooked stair");
    await expect.element(page.getByText("This picture could not load.")).not.toBeInTheDocument();
  });

  test("when nothing can load, words take its place, and the rest still works", async () => {
    await render(
      <Several>
        {figures[0]}
        {figures[1]}
      </Several>,
    );
    await openAt("Two hills");
    shownPicture().src = "data:,";
    await expect.element(page.getByText("This picture could not load.")).toBeVisible();
    await button("Zoom in").click();
    expect(element().querySelector("figcaption")).toHaveTextContent("The valley. Ruth Abara");
    await button("Next picture").click();
    await expect.poll(() => shownPicture().alt).toBe("A crooked stair");
  });

  test("a drawing in the page works too", async () => {
    await render(
      <One>
        <ImageViewerPicture>
          <svg viewBox="0 0 90 60" role="img" aria-label="A square" style={{ width: 200 }}>
            <path d="M20 10h40v40H20z" />
          </svg>
        </ImageViewerPicture>
      </One>,
    );
    await button("Look closer A square").click();
    await expect.poll(() => stage()?.querySelector("svg")?.getBoundingClientRect().width).toBeGreaterThan(900);
    await button("Zoom in").click();
    expect(stage().scrollWidth).toBeGreaterThan(stage().clientWidth);
  });
});

describe("small windows", () => {
  const long = (
    <>
      Donaudampfschifffahrtsgesellschaftskapitänswitwe, a photograph that was found folded into the last page of a
      ship’s log, now in the reading room.
    </>
  );

  test.each([
    [320, 568, ""],
    [320, 568, "200%"],
    [320, 256, ""],
    [667, 375, ""],
    [768, 1024, "200%"],
  ])(
    "at %i by %i with text at %s nothing is cut off at the sides, and all of it can be reached",
    async (width, height, size) => {
      html.style.fontSize = size;
      await page.viewport(width, height);
      await render(
        <ImageViewer>
          {figures[0]}
          <ImageViewerPicture caption={long}>
            <img {...fruit} alt="Fruit" />
          </ImageViewerPicture>
        </ImageViewer>,
      );
      await openAt("Fruit");
      expect(element().scrollWidth).toBeLessThanOrEqual(width);
      for (const name of ["Close", "Zoom in", "Zoom out", "Previous picture", "Next picture"]) {
        const target = button(name).element();
        target.scrollIntoView({ block: "nearest" });
        const { left, right, top, bottom } = target.getBoundingClientRect();
        expect(left).toBeGreaterThanOrEqual(0);
        expect(right).toBeLessThanOrEqual(width);
        expect(top).toBeGreaterThanOrEqual(-1);
        expect(bottom).toBeLessThanOrEqual(height + 1);
        const { x, y } = middle(target);
        expect(target.contains(document.elementFromPoint(x, y))).toBe(true);
      }
      expect(stage().offsetHeight).toBeGreaterThanOrEqual(150);
      const words = element().querySelector("figcaption")!;
      expect(words.scrollWidth).toBeLessThanOrEqual(words.clientWidth);
    },
  );
});

test("the server's HTML has every picture and no button, and starts in the browser without a mismatch", async () => {
  const report = vi.spyOn(console, "error");
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(<Several />);
  expect(container.querySelectorAll("img")).toHaveLength(3);
  expect(container.querySelectorAll(".np-image-viewer-open")).toHaveLength(0);
  const first = container.querySelector("img");
  const root = hydrateRoot(container, <Several />, { onRecoverableError: (error) => console.error(error) });
  await expect.element(button("Look closer Two hills")).toBeVisible();
  expect(container.querySelector("img")).toBe(first);
  expect(report).not.toHaveBeenCalled();
  report.mockRestore();
  root.unmount();
  container.remove();
});

test.skipIf(server.browser === "webkit")("the page behind does not scroll", async () => {
  await render(
    <>
      <One />
      <div style={{ height: 3000 }} />
    </>,
  );
  await openAt("Two hills");
  await userEvent.wheel(stage(), { delta: { y: 600 } });
  await wait(200);
  expect(scrollY).toBe(0);
});
