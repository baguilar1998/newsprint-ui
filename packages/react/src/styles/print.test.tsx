import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { cdp, server } from "vitest/browser";
import { render } from "vitest-browser-react";
import {
  Accordion,
  AccordionItem,
  ArticleText,
  Button,
  Carousel,
  Figure,
  IconButton,
  PageSection,
  SiteFooter,
  SiteHeader,
  StoryGrid,
  StoryTeaser,
} from "../index.ts";

const picture = (width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"/>`)}`;

const find = (selector: string) => document.querySelector<HTMLElement>(selector)!;
const isShown = (selector: string) => find(selector).checkVisibility({ contentVisibilityAuto: true });
const print = (media: "print" | "") => cdp().send("Emulation.setEmulatedMedia", { media });

describe.skipIf(server.browser !== "chromium")("on paper", () => {
  beforeEach(() => print("print"));

  afterEach(async () => {
    await print("");
    delete document.documentElement.dataset.npScheme;
  });

  test("words are dark, also when the page is dark on a screen", async () => {
    document.documentElement.dataset.npScheme = "dark";
    await render(
      <ArticleText>
        <p>Words</p>
      </ArticleText>,
    );
    const colour = () => getComputedStyle(find("p")).color;
    const onPaper = colour();
    await print("");
    expect(colour()).not.toBe(onPaper);
    document.documentElement.dataset.npScheme = "light";
    expect(colour()).toBe(onPaper);
  });

  test("buttons and the links of the site are left out, and the name and the note stay", async () => {
    await render(
      <>
        <SiteHeader name="Proof">
          <a href="#stories">Stories</a>
        </SiteHeader>
        <Button>Save</Button>
        <IconButton label="Close">x</IconButton>
        <SiteFooter name="Proof" note="© Proof">
          <a href="#about">About</a>
        </SiteFooter>
      </>,
    );
    for (const selector of [".np-site-header nav", ".np-button", ".np-icon-button", ".np-site-footer nav"]) {
      expect(isShown(selector), selector).toBe(false);
    }
    for (const selector of [".np-site-header .np-site-name", ".np-site-footer-note"]) {
      expect(isShown(selector), selector).toBe(true);
    }
  });

  test("a long list of links in a footer is left out, and so is a footer without a note", async () => {
    const links = [1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
      <li key={number}>
        <a href={`#${number}`}>Part {number}</a>
      </li>
    ));
    const { rerender } = await render(
      <SiteFooter name="Proof" note="© Proof">
        <ul>{links}</ul>
      </SiteFooter>,
    );
    expect(isShown(".np-site-footer nav")).toBe(false);
    await rerender(
      <SiteFooter name="Proof">
        <ul>{links}</ul>
      </SiteFooter>,
    );
    expect(isShown(".np-site-footer")).toBe(false);
  });

  test("the closed parts of an accordion show their words", async () => {
    await render(
      <Accordion>
        <AccordionItem title="Access">
          <p>Every room is on the ground floor.</p>
        </AccordionItem>
      </Accordion>,
    );
    expect(isShown("details p")).toBe(true);
    expect(find("details p").getBoundingClientRect().height).toBeGreaterThan(0);
    await print("");
    await expect.poll(() => isShown("details p")).toBe(false);
  });

  test("a tall picture leaves room for its caption, and keeps its shape", async () => {
    await render(
      <Figure caption="A tall print">
        <img src={picture(1000, 4000)} alt="" />
      </Figure>,
    );
    await expect.poll(() => find("img").getBoundingClientRect().height).toBeGreaterThan(100);
    const { width, height } = find("img").getBoundingClientRect();
    expect(height).toBeLessThan(610);
    expect(height / width).toBeCloseTo(4, 1);
  });

  test("no picture of a row is cut off at the side", async () => {
    const pictures = [1, 2, 3, 4, 5, 6].map((number) => (
      <Figure key={number} caption={`Print ${number}`}>
        <img src={picture(600, 400)} width={600} height={400} alt="" />
      </Figure>
    ));
    const stories = [1, 2, 3, 4].map((number) => (
      <StoryTeaser
        key={number}
        title={<a href="#story">Story</a>}
        picture={<img src={picture(600, 400)} width={600} height={400} alt="" />}
      />
    ));
    await render(
      <div style={{ width: 720 }}>
        <Carousel label="Prints" layout="row">
          {pictures}
        </Carousel>
        <PageSection title="Stories" layout="above">
          <StoryGrid>{stories}</StoryGrid>
        </PageSection>
      </div>,
    );
    const items = [...document.querySelectorAll(".np-carousel-list > li, .np-story-grid > li")];
    expect(items).toHaveLength(10);
    for (const item of items) expect(item.getBoundingClientRect().right).toBeLessThanOrEqual(721);
  });

  test("a heading stays with what follows it", async () => {
    await render(
      <div style={{ width: 720 }}>
        <PageSection title="Short reads">Words</PageSection>
      </div>,
    );
    expect(getComputedStyle(find("h2")).breakAfter).toBe("avoid");
    expect(getComputedStyle(find(".np-page-section-title")).display).toBe("block");
  });
});
