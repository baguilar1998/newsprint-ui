import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { ArtworkFacts, Fact } from "./index.ts";

test("the lines stay visible in high contrast mode, also on a block", async () => {
  await render(
    [undefined, "blue"].map((block) => (
      <div key={block ?? "page"} data-np-block={block}>
        <ArtworkFacts>
          <Fact name="Date">1893</Fact>
        </ArtworkFacts>
      </div>
    )),
  );
  const canvas = getComputedStyle(document.body).backgroundColor;
  const rows = [...document.querySelectorAll(".np-fact")];
  expect(rows).toHaveLength(2);
  for (const row of rows) {
    const line = getComputedStyle(row);
    expect(line).toMatchObject({ borderTopStyle: "solid", borderBottomStyle: "solid", borderTopWidth: "1px" });
    expect(line.borderTopColor).toBe(line.color);
    expect(line.borderTopColor).not.toBe(canvas);
  }
});
