import { expect, test } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { hills } from "./examples/art.ts";
import { ImageViewer, ImageViewerPicture } from "./index.ts";

// Temporary: writes down where Tab goes, to find out why WebKit on Linux differs.
const name = () => {
  const active = document.activeElement;
  if (!active || active === document.body) return document.hasFocus() ? "body" : "body(away)";
  if (active.tagName === "DIALOG") return "dialog";
  return active.tagName === "DIV" ? "STAGE" : active.textContent;
};
const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));
async function walk(title: string, steps: number, ms: number) {
  const order = [name()];
  for (let step = 0; step < steps; step++) {
    await pressTab();
    const early = name();
    if (ms) await pause(ms);
    order.push(early === name() ? early : `${early}->${name()}`);
  }
  console.log(`TABS ${server.browser} ${title}: ${order.join(" > ")}`);
}

test.each(["mouse", "keyboard"])("viewer, %s", async (way) => {
  await render(
    <ImageViewer>
      <ImageViewerPicture caption="Two hills">
        <img {...hills} alt="Two hills" />
      </ImageViewerPicture>
    </ImageViewer>,
  );
  await page.getByRole("button", { name: /Two hills/ }).click();
  await expect.element(page.getByRole("dialog")).toBeVisible();
  await pause(300);
  await walk(`viewer ${way} before`, 6, 0);
  const zoomIn = page.getByRole("button", { name: "Zoom in", exact: true });
  if (way === "mouse") await zoomIn.click();
  else {
    (zoomIn.element() as HTMLElement).focus();
    await userEvent.keyboard("{Enter}");
  }
  await walk(`viewer ${way} zoomed quick`, 6, 0);
  await walk(`viewer ${way} zoomed slow`, 14, 60);
});

test.each([true, false])("plain dialog, scrolls %s", async (scrolls) => {
  await render(
    <dialog>
      <button type="button">One</button>
      <button type="button">Two</button>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: like the picture of the viewer */}
      <div tabIndex={0} style={{ width: 100, height: 100, overflow: scrolls ? "auto" : "visible" }}>
        <div style={{ width: 300, height: 300 }} />
      </div>
    </dialog>,
  );
  document.querySelector("dialog")!.showModal();
  await walk(`plain scrolls=${scrolls} start`, 6, 0);
  await page.getByRole("button", { name: "Two" }).click();
  await walk(`plain scrolls=${scrolls} after click`, 14, 60);
});
