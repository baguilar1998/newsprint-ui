import { type ComponentProps, createRef } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, onTestFinished, test, vi } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { TextLink } from "../text-link/index.ts";
import { ines, tomas } from "./examples/people.ts";
import { Avatar } from "./index.ts";

const broken = "data:image/png;base64,broken";
const Picture = (props: ComponentProps<"img">) => <img {...ines} alt="" {...props} />;

const avatar = () => document.querySelector<HTMLElement>(".np-avatar")!;
const initials = () => document.querySelector<HTMLElement>(".np-avatar-initials")!;
const image = () => document.querySelector("img")!;
const boxOf = (element: Element) => element.getBoundingClientRect();
const styleOf = (element: Element) => getComputedStyle(element);
const showsPicture = () => expect.poll(() => avatar().dataset.picture).toBe("shown");
const showsInitials = () => expect.poll(() => avatar().dataset.picture).toBe("missing");

describe("name", () => {
  test("is not said by default, because it is printed beside the picture", async () => {
    await render(
      <p>
        <Avatar name="Ines Calloway" picture={<Picture alt="Ines on a boat" />} /> Ines Calloway
      </p>,
    );
    expect(avatar()).toHaveAttribute("aria-hidden", "true");
    await expect.element(page.getByRole("img")).not.toBeInTheDocument();
  });

  test.each([
    ["a picture", <Picture key="picture" alt="Ines on a boat" />],
    ["initials", undefined],
  ])("is said once when it stands alone, with %s", async (_, picture) => {
    await render(
      <a href="#ines">
        <Avatar alone name="Ines Calloway" picture={picture} />
      </a>,
    );
    await expect.element(page.getByRole("link", { name: "Ines Calloway", exact: true })).toBeVisible();
    await expect.element(page.getByRole("img", { name: "Ines Calloway", exact: true })).toBeVisible();
    expect(avatar()).not.toHaveAttribute("aria-hidden");
  });

  test("can be said in other words", async () => {
    await render(<Avatar alone name="Ines Calloway" aria-label="All stories by Ines Calloway" />);
    await expect.element(page.getByRole("img", { name: "All stories by Ines Calloway" })).toBeVisible();
  });
});

describe("initials", () => {
  test("come from the name, and can be replaced", async () => {
    const { rerender } = await render(<Avatar name="Ines Calloway" />);
    expect(initials().textContent).toBe("IC");
    await rerender(<Avatar name="Proof, a paper" initials="P" />);
    expect(initials().textContent).toBe("P");
  });

  test.each(["small", "medium", "large"] as const)("the widest two fit in %s, also with large text", async (size) => {
    onTestFinished(() => {
      document.documentElement.style.fontSize = "";
    });
    for (const fontSize of ["100%", "200%"]) {
      document.documentElement.style.fontSize = fontSize;
      const { unmount } = await render(<Avatar name="Will Marsh" size={size} />);
      const letters = initials().firstElementChild!;
      expect(boxOf(letters).width).toBeLessThanOrEqual(boxOf(avatar()).width);
      expect(Number.parseFloat(styleOf(letters).fontSize)).toBeGreaterThanOrEqual(15);
      await unmount();
    }
  });

  test("a name without a letter and without a picture leaves nothing behind", async () => {
    const { rerender } = await render(<Avatar name="" />);
    expect(styleOf(avatar()).display).toBe("none");
    await rerender(<Avatar name="" picture={<Picture src={broken} />} />);
    await expect.poll(() => styleOf(avatar()).display).toBe("none");
    await rerender(<Avatar name="" picture={<Picture />} />);
    await expect.poll(() => styleOf(avatar()).display).not.toBe("none");
  });

  test.each([
    ["default", "light", "rgb(236, 235, 231)", "rgb(23, 23, 23)"],
    ["default", "dark", "rgb(34, 34, 33)", "rgb(242, 241, 238)"],
    ["bevy", "light", "rgb(228, 229, 231)", "rgb(26, 26, 28)"],
  ])("%s theme, %s: ink on wall grey", async (theme, scheme, backgroundColor, color) => {
    await render(
      <div data-np-theme={theme} data-np-scheme={scheme}>
        <Avatar name="Ines Calloway" />
      </div>,
    );
    expect(styleOf(avatar())).toMatchObject({ backgroundColor, color });
  });

  test("on a block they are dark on white, also in dark theme", async () => {
    await render(
      <div data-np-scheme="dark">
        <div data-np-block="blue">
          <Avatar name="Ines Calloway" />
        </div>
      </div>,
    );
    expect(styleOf(avatar())).toMatchObject({ backgroundColor: "rgb(255, 255, 255)", color: "rgb(23, 23, 23)" });
  });
});

describe("picture", () => {
  test.each([
    ["small", 32],
    ["medium", 48],
    ["large", 96],
  ] as const)("%s is a square of %ipx, whatever the shape of the picture", async (size, side) => {
    for (const person of [ines, tomas]) {
      const { unmount } = await render(<Avatar name="Ines" size={size} picture={<Picture {...person} />} />);
      await showsPicture();
      for (const element of [avatar(), image()]) {
        expect(boxOf(element)).toMatchObject({ width: side, height: side, top: boxOf(avatar()).top });
      }
      expect(styleOf(image()).objectFit).toBe("cover");
      await unmount();
    }
  });

  test("keeps its shape in a picture element, and with the usual CSS reset for images", async () => {
    await render(
      <>
        <style>{"img { max-width: 100%; height: auto; display: block }"}</style>
        <Avatar
          name="Ines Calloway"
          picture={
            <picture>
              <source srcSet={ines.src} />
              <Picture />
            </picture>
          }
        />
      </>,
    );
    await showsPicture();
    expect(boxOf(image())).toMatchObject({ width: 48, height: 48 });
  });

  test("a picture that fills its place, like the one of Next.js, stays inside", async () => {
    const style = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;
    await render(<Avatar name="Ines Calloway" picture={<Picture style={style} />} />);
    await showsPicture();
    expect(boxOf(image())).toMatchObject({ width: 48, height: 48, top: boxOf(avatar()).top });
  });

  test("the site chooses which part shows", async () => {
    await render(<Avatar name="Ines Calloway" picture={<Picture style={{ objectPosition: "100% 10%" }} />} />);
    expect(styleOf(image()).objectPosition).toBe("100% 10%");
  });

  test("covers the initials, also when it is a drawing with holes", async () => {
    const { rerender } = await render(<Avatar name="Proof" picture={<Picture />} />);
    await showsPicture();
    expect(styleOf(initials()).visibility).toBe("hidden");
    await rerender(<Avatar name="Proof" picture={<svg viewBox="0 0 9 9" aria-hidden="true" />} />);
    expect(boxOf(document.querySelector("svg")!)).toMatchObject({ width: 48, height: 48 });
    expect(styleOf(initials()).visibility).toBe("hidden");
  });

  test("gives way to the initials when it fails, and comes back", async () => {
    const { rerender } = await render(<Avatar name="Ines Calloway" picture={<Picture src={broken} />} />);
    await showsInitials();
    expect(styleOf(initials()).visibility).toBe("visible");
    expect(styleOf(image()).display).toBe("none");
    expect(boxOf(avatar()).width).toBe(48);
    await rerender(<Avatar name="Ines Calloway" picture={<Picture />} />);
    await showsPicture();
    expect(styleOf(image()).display).not.toBe("none");
  });

  test("in a teaser, it does not keep the place of the teaser's own missing picture", async () => {
    await render(
      <StoryTeaser
        title={<a href="#story">After the wave</a>}
        picture={<Picture src={broken} />}
        details={<Avatar name="Ines Calloway" picture={<Picture />} />}
      />,
    );
    await showsPicture();
    await expect.poll(() => document.querySelector(".np-story-teaser")!.hasAttribute("data-picture")).toBe(false);
    expect(boxOf(avatar()).width).toBe(48);
  });
});

describe("in a link", () => {
  test("a small one is 44px to press, and shows focus", async () => {
    await render(
      <a href="#ines">
        <Avatar alone name="Ines Calloway" size="small" />
      </a>,
    );
    const link = page.getByRole("link").element();
    expect(boxOf(link)).toMatchObject({ width: 44, height: 44 });
    await pressTab();
    expect(document.activeElement).toBe(link);
    expect(styleOf(link)).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineOffset: "3px" });
  });

  test("with the name beside it, there is one link, and only the name is underlined", async () => {
    await render(
      <a href="#ines">
        <Avatar name="Ines Calloway" /> Ines Calloway
      </a>,
    );
    const link = page.getByRole("link", { name: "Ines Calloway", exact: true }).element();
    expect(styleOf(link).textDecorationLine).toBe("underline");
    expect(styleOf(initials().firstElementChild!).display).toBe("inline-block");
    expect(boxOf(link).height).toBeGreaterThanOrEqual(44);
  });

  test("a TextLink keeps its own look", async () => {
    await render(
      <TextLink href="#ines">
        <Avatar alone name="Ines Calloway" />
      </TextLink>,
    );
    expect(styleOf(page.getByRole("link").element()).display).toBe("inline");
  });
});

test("passes on a ref", async () => {
  const ref = createRef<HTMLSpanElement>();
  await render(<Avatar ref={ref} name="Ines Calloway" />);
  expect(ref.current).toBe(avatar());
});

describe("from the server", () => {
  const start = (app: React.ReactElement) => {
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(app);
    const onError = vi.spyOn(console, "error");
    let root: ReturnType<typeof hydrateRoot> | undefined;
    onTestFinished(() => {
      root?.unmount();
      container.remove();
      onError.mockRestore();
    });
    return {
      onError,
      hydrate: () => {
        root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
      },
    };
  };

  test("the initials show before JavaScript, and when the picture failed before React started", async () => {
    const { hydrate, onError } = start(<Avatar name="Ines Calloway" picture={<Picture src={broken} />} />);
    await expect.poll(() => image().complete).toBe(true);
    expect(initials().textContent).toBe("IC");
    expect(styleOf(initials()).visibility).toBe("visible");
    hydrate();
    await showsInitials();
    expect(styleOf(image()).display).toBe("none");
    expect(onError).not.toHaveBeenCalled();
  });

  test.each(["نجيب محفوظ", "क्षितिज ठाकुर", "김 민수", "👩‍🎨"])("%s has the same initials in both", async (name) => {
    const { hydrate, onError } = start(<Avatar name={name} picture={<Picture />} />);
    const before = initials().textContent;
    hydrate();
    await showsPicture();
    expect(initials().textContent).toBe(before);
    expect(onError).not.toHaveBeenCalled();
  });
});
