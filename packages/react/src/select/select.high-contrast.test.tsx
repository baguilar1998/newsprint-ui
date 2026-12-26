import { expect, test } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Select } from "./index.ts";

const option = <option>Books</option>;
const select = (name: string) => page.getByRole("combobox", { name }).element();
const styleOf = (name: string) => getComputedStyle(select(name));
const arrowOf = (name: string) => getComputedStyle(select(name).nextElementSibling as Element);

test("the box and its arrow stay visible in high contrast mode", async () => {
  await render(
    <>
      <Select aria-label="Section">{option}</Select>
      <Select aria-label="Wrong" aria-invalid>
        {option}
      </Select>
    </>,
  );
  expect(styleOf("Section").borderTopColor).not.toBe(styleOf("Section").backgroundColor);
  expect(arrowOf("Section").stroke).not.toBe(styleOf("Section").backgroundColor);
  expect(styleOf("Section").borderTopWidth).toBe("1px");
  expect(styleOf("Wrong").borderTopWidth).toBe("2px");
});

test("a disabled select and its arrow are grey in high contrast mode", async () => {
  await render(
    <>
      <p style={{ color: "GrayText" }}>Grey</p>
      <Select aria-label="Section">{option}</Select>
      <Select disabled aria-label="Disabled">
        {option}
      </Select>
    </>,
  );
  const grey = getComputedStyle(page.getByText("Grey").element()).color;
  expect(styleOf("Section").color).not.toBe(grey);
  expect(styleOf("Disabled")).toMatchObject({ color: grey, borderTopColor: grey });
  expect(arrowOf("Disabled").color).toBe(grey);
});

test("the text look is still underlined in high contrast mode", async () => {
  await render(
    <Select variant="text" aria-label="Order">
      {option}
    </Select>,
  );
  expect(styleOf("Order").textDecorationLine).toBe("underline");
  expect(styleOf("Order").textDecorationColor).not.toBe("rgba(0, 0, 0, 0)");
});

test("the chosen option of the open list stands out in high contrast mode", async () => {
  await render(
    <Select aria-label="Section">
      {option}
      <option>Film</option>
    </Select>,
  );
  await userEvent.click(page.getByRole("combobox"));
  await expect.element(page.getByRole("option", { name: "Film" })).toBeVisible();
  const [books, film] = page
    .getByRole("option")
    .elements()
    .map((element) => getComputedStyle(element));
  expect(books?.backgroundColor).not.toBe(film?.backgroundColor);
  expect(books?.color).not.toBe(books?.backgroundColor);
});
