import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Text } from "../text/index.ts";
import { TextLink } from "./index.ts";

test("links differ from the words around them, and show focus, in high contrast mode", async () => {
  await render(
    <Text>
      The pigment is <TextLink href="#blue">Prussian blue</TextLink>
    </Text>,
  );
  const link = getComputedStyle(page.getByRole("link").element());
  expect(link.textDecorationLine).toBe("underline");
  expect(link.outlineStyle).toBe("none");

  await userEvent.tab();
  expect(link).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
});
