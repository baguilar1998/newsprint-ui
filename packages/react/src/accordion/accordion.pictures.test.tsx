import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import "../../test/fonts.css";
import { Accordion, AccordionItem } from "./index.ts";

function Parts() {
  return (
    <Accordion>
      <AccordionItem title="Opening hours">From 10 to 18.</AccordionItem>
      <AccordionItem title="Tickets" open>
        Free on the first Sunday of <a href="#month">each month</a>. On other days you pay what you can.
      </AccordionItem>
      <AccordionItem title="How do I get to the museum from the station in the evening?">Take bus 506.</AccordionItem>
      <AccordionItem title="Transcript" open>
        <p>Proof: When did you start with blue?</p>
        <p>Ana Ferreira: The winter my kiln broke.</p>
      </AccordionItem>
    </Accordion>
  );
}

test.each([
  ["default", "light"],
  ["default", "dark"],
  ["bevy", "light"],
  ["bevy", "dark"],
])("%s theme, %s", async (theme, scheme) => {
  await page.viewport(414, 1200);
  await render(
    <div data-testid="picture" data-np-theme={theme} data-np-scheme={scheme} style={{ width: 392 }}>
      <div style={{ padding: 16 }}>
        <Parts />
      </div>
      <div data-np-block={theme === "bevy" ? "gin" : "blue"} style={{ padding: 16 }}>
        <Parts />
      </div>
    </div>,
  );
  await document.fonts.ready;
  await expect(page.getByTestId("picture")).toMatchScreenshot(`accordion-${theme}-${scheme}`);
});

test("focus and hover on open parts", async () => {
  await page.viewport(414, 1200);
  await render(
    <div data-testid="picture" style={{ width: 392 }}>
      <div style={{ padding: 16 }}>
        <Accordion>
          <AccordionItem title="Focus" open>
            From 10 to 18.
          </AccordionItem>
          <AccordionItem title="Hover" open>
            Free on Sundays.
          </AccordionItem>
        </Accordion>
      </div>
    </div>,
  );
  await document.fonts.ready;
  await pressTab();
  await userEvent.hover(page.getByText("Hover"));
  await expect(page.getByTestId("picture")).toMatchScreenshot("accordion-focus-and-hover");
});
