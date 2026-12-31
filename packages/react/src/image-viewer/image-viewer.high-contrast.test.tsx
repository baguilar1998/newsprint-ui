import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { hills } from "./examples/art.ts";
import { ImageViewer, ImageViewerPicture } from "./index.ts";

test("the buttons, the dimmed one and focus stay clear in high contrast mode", async () => {
  await render(
    <ImageViewer>
      <ImageViewerPicture>
        <img {...hills} alt="Two hills" />
      </ImageViewerPicture>
    </ImageViewer>,
  );
  const button = (name: string) => page.getByRole("button", { name });
  const style = (name: string) => getComputedStyle(button(name).element());
  expect(style("Look closer Two hills").borderTopStyle).toBe("solid");
  await button("Look closer Two hills").click();
  for (const name of ["Zoom in", "Close"]) {
    expect(style(name).borderTopStyle).toBe("solid");
    expect(style(name).borderTopWidth).toBe("1px");
  }
  expect(style("Zoom out").color).not.toBe(style("Zoom in").color);
  await button("Zoom in").click();
  await userEvent.tab();
  const picture = page.getByRole("group", { name: "Pictures" });
  await expect.element(picture).toHaveFocus();
  expect(getComputedStyle(picture.element()).outlineStyle).toBe("solid");
});
