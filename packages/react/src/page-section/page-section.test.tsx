import { afterEach, describe, expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Text } from "../text/index.ts";
import { PageSection, type PageSectionProps } from "./index.ts";

afterEach(() => {
  document.documentElement.style.fontSize = "";
});

const boxOf = (element: Element) => element.getBoundingClientRect();

async function draw(width: number, props: Partial<PageSectionProps> = {}) {
  await page.viewport(width, 900);
  document.body.style.margin = "0";
  await render(
    <PageSection title="Shows" data-testid="section" {...props}>
      <Text data-testid="content">Three shows this winter.</Text>
    </PageSection>,
  );
  return {
    section: boxOf(page.getByTestId("section").element()),
    heading: boxOf(page.getByRole("heading").element()),
    content: boxOf(page.getByTestId("content").element()),
  };
}

describe("place", () => {
  test("the heading stands beside the content, which starts at column 5", async () => {
    const { section, heading, content } = await draw(1200);
    expect(content.top).toBeCloseTo(heading.top, 0);
    expect(heading.left).toBe(32);
    const column = (section.width - 64 - 11 * 24) / 12;
    expect(content.left).toBeCloseTo(32 + 4 * (column + 24), 0);
  });

  test("on a phone the heading stands above the content", async () => {
    const { heading, content } = await draw(390);
    expect(content.top - heading.bottom).toBeCloseTo(16, 0);
    expect([heading.left, content.left]).toEqual([16, 16]);
  });

  test("with layout above, the content gets the whole width of the page", async () => {
    const { section, heading, content } = await draw(1200, { layout: "above" });
    expect(content.top - heading.bottom).toBeCloseTo(24, 0);
    expect(content.left).toBe(section.left);
  });

  test("on a very wide screen the sides line up with the page", async () => {
    const { heading } = await draw(2000);
    expect(heading.left).toBe(200);
  });

  test("a narrow place on a wide screen also gets one column", async () => {
    await page.viewport(1200, 900);
    await render(
      <div style={{ width: 400 }}>
        <PageSection title="Shows">
          <Text data-testid="content">Three shows.</Text>
        </PageSection>
      </div>,
    );
    expect(boxOf(page.getByTestId("content").element()).top).toBeGreaterThan(
      boxOf(page.getByRole("heading").element()).bottom,
    );
  });
});

test("it keeps a width inside a row that fits its content", async () => {
  await render(
    <div style={{ display: "flex" }}>
      <PageSection title="Shows" data-testid="section">
        Three shows.
      </PageSection>
    </div>,
  );
  expect(boxOf(page.getByTestId("section").element()).width).toBeGreaterThan(100);
});

test("plain words get the reading font", async () => {
  await render(
    <PageSection title="Shows">
      <p>Three shows.</p>
    </PageSection>,
  );
  expect(getComputedStyle(page.getByText("Three shows.").element()).fontFamily).toContain("Source Serif 4");
});

test("the level changes the element and not the size", async () => {
  await render(
    <>
      <PageSection title="Two" />
      <PageSection title="Three" level={3} />
    </>,
  );
  const sizeOf = (level: number) => getComputedStyle(page.getByRole("heading", { level }).element()).fontSize;
  expect(sizeOf(3)).toBe(sizeOf(2));
});

test("without content, nothing empty is drawn", async () => {
  await render(<PageSection title="Shows" data-testid="section" />);
  expect(document.querySelector(".np-page-section-content")).toBeNull();
});

test("long words stay on a narrow phone with large text", async () => {
  await page.viewport(320, 900);
  document.documentElement.style.fontSize = "200%";
  document.body.style.margin = "0";
  await render(<PageSection title="Donaudampfschifffahrtsgesellschaftskapitän">Three shows.</PageSection>);
  expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
});
