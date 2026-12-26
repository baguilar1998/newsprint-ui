import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, server, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Select } from "./index.ts";

const options = ["Art", "Books", "Photography"].map((name) => <option key={name}>{name}</option>);

function Controlled() {
  const [section, setSection] = useState("Books");
  return (
    <>
      <Select aria-label="Section" value={section} onChange={(event) => setSection(event.target.value)}>
        {options}
      </Select>
      <p>{section}</p>
    </>
  );
}

test("is the browser's own select", async () => {
  const onChange = vi.fn();
  await render(
    <Select aria-label="Section" onChange={onChange}>
      {options}
    </Select>,
  );
  const select = page.getByRole("combobox", { name: "Section" });
  expect(select.element().tagName).toBe("SELECT");
  await userEvent.selectOptions(select, "Books");
  await expect.element(select).toHaveValue("Books");
  expect(onChange).toHaveBeenCalledOnce();
});

test("the arrow lets clicks through and is not read out", async () => {
  await render(<Select aria-label="Section">{options}</Select>);
  const select = page.getByRole("combobox").element();
  const arrow = select.nextElementSibling as Element;
  const { left, top, width, height } = arrow.getBoundingClientRect();
  expect(width).toBeGreaterThan(0);
  expect(document.elementFromPoint(left + width / 2, top + height / 2)).toBe(select);
  expect(arrow.getAttribute("aria-hidden")).toBe("true");
});

test.each(["box", "text"] as const)("the %s look is 44px high and shows keyboard focus", async (variant) => {
  await render(
    <Select variant={variant} aria-label="Section">
      {options}
    </Select>,
  );
  await userEvent.tab();
  const select = page.getByRole("combobox").element();
  expect(document.activeElement).toBe(select);
  expect(select.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  expect(getComputedStyle(select).outlineWidth).toBe("3px");
});

test("a list of several choices has no arrow", async () => {
  await render(
    <Select multiple aria-label="Sections">
      {options}
    </Select>,
  );
  const list = page.getByRole("listbox");
  await userEvent.selectOptions(list, ["Art", "Books"]);
  await expect.element(list).toHaveValue(["Art", "Books"]);
  expect(list.element().nextElementSibling).toBeNull();
});

test("a first option that cannot be chosen does not make the select look disabled", async () => {
  await render(
    <>
      <Select aria-label="Plain">{options}</Select>
      <Select aria-label="With a prompt" defaultValue="">
        <option value="" disabled>
          Choose a section
        </option>
      </Select>
    </>,
  );
  const [plain, prompt] = page
    .getByRole("combobox")
    .elements()
    .map((element) => getComputedStyle(element));
  expect(prompt?.borderTopColor).toBe(plain?.borderTopColor);
  expect(prompt?.cursor).toBe("pointer");
});

test("typing the start of a word chooses it", async () => {
  await render(<Select aria-label="Section">{options}</Select>);
  await userEvent.tab();
  await userEvent.keyboard("p");
  await expect.element(page.getByRole("combobox")).toHaveValue("Photography");
});

test("works with your own state", async () => {
  await render(<Controlled />);
  const select = page.getByRole("combobox");
  await expect.element(select).toHaveValue("Books");
  await userEvent.selectOptions(select, "Art");
  await expect.element(select).toHaveValue("Art");
  await expect.element(page.getByRole("paragraph")).toHaveTextContent("Art");
});

test("a form reset brings the first choice back", async () => {
  await render(
    <form aria-label="Story">
      <Select aria-label="Section" name="section" defaultValue="Books">
        {options}
      </Select>
    </form>,
  );
  const form = page.getByRole("form").element() as HTMLFormElement;
  await userEvent.selectOptions(page.getByRole("combobox"), "Art");
  expect(new FormData(form).get("section")).toBe("Art");
  form.reset();
  expect(new FormData(form).get("section")).toBe("Books");
});

test("a disabled select looks it, and the keyboard skips it", async () => {
  await render(
    <>
      <Select disabled aria-label="Section">
        {options}
      </Select>
      <Select disabled variant="text" aria-label="Order">
        {options}
      </Select>
      <Select aria-label="Last">{options}</Select>
    </>,
  );
  await userEvent.tab();
  await expect.element(page.getByRole("combobox", { name: "Last" })).toHaveFocus();
  const styleOf = (name: string) => getComputedStyle(page.getByRole("combobox", { name }).element());
  expect(styleOf("Section").cursor).toBe("not-allowed");
  expect(styleOf("Section").color).not.toBe(styleOf("Last").color);
  expect(styleOf("Order").textDecorationLine).toBe("none");
  expect(styleOf("Order").borderTopColor).toBe("rgba(0, 0, 0, 0)");
});

// Firefox has no list that CSS can style, so it shows its own.
describe.skipIf(server.browser === "firefox")("the open list", () => {
  const option = (name: string) => page.getByRole("option", { name });
  const styleOf = (name: string) => getComputedStyle(option(name).element());
  const list = () => getComputedStyle(page.getByRole("combobox").element(), "::picker(select)");

  test("has the box, the font and the filled choice of the library", async () => {
    await render(
      <Select aria-label="Section" defaultValue="Books">
        {options}
      </Select>,
    );
    await userEvent.click(page.getByRole("combobox"));
    await expect.element(option("Art")).toBeVisible();
    expect(list()).toMatchObject({
      borderTopWidth: "1px",
      borderTopLeftRadius: "0px",
      backgroundColor: "rgb(255, 255, 255)",
      boxShadow: "none",
    });
    expect(styleOf("Art").fontFamily).toContain("Archivo");
    expect(styleOf("Art").color).toBe("rgb(23, 23, 23)");
    expect(styleOf("Books")).toMatchObject({ backgroundColor: "rgb(23, 23, 23)", color: "rgb(255, 255, 255)" });
    for (const element of page.getByRole("option").elements()) {
      expect(element.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  });

  test("the mouse underlines a choice, and a click chooses it", async () => {
    const onChange = vi.fn();
    await render(
      <Select aria-label="Section" onChange={onChange}>
        {options}
      </Select>,
    );
    await userEvent.click(page.getByRole("combobox"));
    await option("Photography").hover();
    expect(styleOf("Photography").textDecorationLine).toBe("underline");
    expect(styleOf("Books").textDecorationLine).toBe("none");
    await option("Photography").click();
    await expect.element(page.getByRole("combobox")).toHaveValue("Photography");
    expect(onChange).toHaveBeenCalledOnce();
    await expect.element(option("Books")).not.toBeVisible();
  });

  test("the keyboard opens it, moves with a visible outline and chooses", async () => {
    await render(<Select aria-label="Section">{options}</Select>);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    await expect.element(option("Art")).toBeVisible();
    await userEvent.keyboard("{ArrowDown}");
    await expect.element(option("Books")).toHaveFocus();
    expect(styleOf("Books")).toMatchObject({ outlineStyle: "solid", outlineWidth: "3px", outlineOffset: "-3px" });
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getByRole("combobox")).toHaveValue("Books");
    await expect.element(page.getByRole("combobox")).toHaveFocus();
  });

  test("a choice that is not possible looks soft and cannot be chosen", async () => {
    await render(
      <Select aria-label="Section" defaultValue="">
        <option value="" disabled>
          Choose a section
        </option>
        {options}
      </Select>,
    );
    await userEvent.click(page.getByRole("combobox"));
    await expect.element(option("Art")).toBeVisible();
    expect(styleOf("Choose a section")).toMatchObject({
      color: "rgb(91, 91, 88)",
      backgroundColor: "rgba(0, 0, 0, 0)",
      cursor: "not-allowed",
    });
  });

  test("in a dark theme and on a block it has their colours", async () => {
    await render(
      <>
        <div data-np-scheme="dark">
          <Select aria-label="Dark">{options}</Select>
        </div>
        <div data-np-scheme="dark" data-np-block="blue">
          <Select aria-label="Block">{options}</Select>
        </div>
      </>,
    );
    const colours = (name: string) => {
      const style = getComputedStyle(page.getByRole("combobox", { name }).element(), "::picker(select)");
      return [style.backgroundColor, style.color];
    };
    expect(colours("Dark")).toEqual(["rgb(18, 18, 18)", "rgb(242, 241, 238)"]);
    expect(colours("Block")).toEqual(["rgb(255, 255, 255)", "rgb(23, 23, 23)"]);
  });
});

test("a list of several choices keeps the browser's own look", async () => {
  await render(
    <Select multiple aria-label="Sections">
      {options}
    </Select>,
  );
  expect(getComputedStyle(page.getByRole("listbox").element()).appearance).toBe("none");
});
