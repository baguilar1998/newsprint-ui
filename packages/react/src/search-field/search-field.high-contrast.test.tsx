import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { SearchField } from "./index.ts";

function systemColor(name: string) {
  const probe = document.body.appendChild(document.createElement("i"));
  probe.style.color = name;
  const { color } = getComputedStyle(probe);
  probe.remove();
  return color;
}

test("the edge of the list, the active suggestion and focus are visible in high contrast mode", async () => {
  await render(
    <SearchField
      aria-label="Search"
      suggestions={[{ text: "Hokusai", note: "Artist", href: "#hokusai" }, { text: "waves" }]}
    />,
  );
  await page.getByRole("combobox").click();
  await userEvent.keyboard("{ArrowDown}");
  const [active, other] = [...document.querySelectorAll("[role=option]")].map((each) => getComputedStyle(each));
  expect(active).toMatchObject({
    backgroundColor: systemColor("Highlight"),
    color: systemColor("HighlightText"),
  });
  expect(other!.backgroundColor).not.toBe(active!.backgroundColor);
  expect(getComputedStyle(document.querySelector(".np-search-field-option-note")!).color).toBe(
    systemColor("HighlightText"),
  );
  expect(getComputedStyle(page.getByRole("listbox").element()).borderTopStyle).toBe("solid");
  const box = getComputedStyle(document.querySelector(".np-search-field-box")!);
  expect(box).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px" });
});
