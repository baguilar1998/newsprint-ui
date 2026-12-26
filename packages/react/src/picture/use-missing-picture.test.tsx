import { expect, test } from "vitest";
import { page } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Figure } from "../figure/index.ts";

const svg = (attributes: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" ${attributes}><path d="M0 0h9v9z"/></svg>`)}`;

test.each([
  ["with only a viewBox", 'viewBox="0 0 9 9"'],
  ["without any size", ""],
  ["with a size", 'width="9" height="9"'],
])("a drawing %s is not taken for a missing one", async (_, attributes) => {
  await render(
    <Figure caption="A triangle.">
      <img src={svg(attributes)} alt="A black triangle." />
    </Figure>,
  );
  const picture = page.getByAltText("A black triangle.").element() as HTMLImageElement;
  await picture.decode().catch(() => undefined);
  await expect.element(page.getByText("A triangle.", { exact: true })).toBeVisible();
});
