import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { FieldGroup } from "../field/index.ts";
import { TextLink } from "../text-link/index.ts";
import { Checkbox } from "./index.ts";

const checkbox = () => page.getByRole("checkbox");
const input = () => checkbox().element() as HTMLInputElement;
const label = () => input().closest("label")!;
const rules = (
  <>
    I agree to the <TextLink href="#rules">house rules</TextLink>
  </>
);

function Mine() {
  const [on, setOn] = useState(true);
  return (
    <Checkbox checked={on} onChange={(event) => setOn(event.target.checked)}>
      {on ? "On" : "Off"}
    </Checkbox>
  );
}

describe("what a screen reader gets", () => {
  test("the words are the name, and there is nothing else to say", async () => {
    await render(<Checkbox>Send me the letter</Checkbox>);
    await expect.element(checkbox()).toHaveAccessibleName("Send me the letter");
    for (const name of ["aria-describedby", "aria-invalid", "required"]) {
      await expect.element(checkbox()).not.toHaveAttribute(name);
    }
  });

  test("required, wrong, then the error, the hint and your own words", async () => {
    await render(
      <>
        <Checkbox required hint="They fit on one page." error="Agree to comment" aria-describedby="more">
          {rules}
        </Checkbox>
        <p id="more">Since 2024.</p>
      </>,
    );
    await expect.element(checkbox()).toHaveAccessibleName("I agree to the house rules");
    await expect.element(checkbox()).toBeRequired();
    await expect.element(checkbox()).toBeInvalid();
    await expect.element(checkbox()).toHaveAccessibleDescription("Agree to comment They fit on one page. Since 2024.");
    await expect.element(page.getByRole("alert")).not.toBeInTheDocument();
  });

  test("the word for required is seen but not read twice, and can be replaced", async () => {
    await render(
      <Checkbox required requiredText="Obligatoire">
        J’accepte
      </Checkbox>,
    );
    await expect.element(page.getByText("Obligatoire")).toBeVisible();
    await expect.element(checkbox()).toHaveAccessibleName("J’accepte");
  });

  test("several in a group have the group's name and error", async () => {
    await render(
      <FieldGroup label="Topics" error="Choose one">
        <Checkbox>Books</Checkbox>
        <Checkbox>Film</Checkbox>
      </FieldGroup>,
    );
    const group = page.getByRole("group", { name: "Topics" });
    await expect.element(group).toHaveAccessibleDescription("Choose one");
    await expect.element(group.getByRole("checkbox", { name: "Film" })).toBeVisible();
    for (const box of group.getByRole("checkbox").elements()) {
      expect(getComputedStyle(box)).toMatchObject({ borderTopWidth: "2px", borderTopColor: "rgb(192, 31, 31)" });
    }
  });
});

describe("choosing", () => {
  test("a click on the words turns it on and off", async () => {
    await render(<Checkbox>Send me the letter</Checkbox>);
    await page.getByText("Send me the letter").click();
    await expect.element(checkbox()).toBeChecked();
    await page.getByText("Send me the letter").click();
    await expect.element(checkbox()).not.toBeChecked();
  });

  test("Tab reaches it, focus is visible, and Space turns it on and off", async () => {
    await render(<Checkbox>Send me the letter</Checkbox>);
    await pressTab();
    await expect.element(checkbox()).toHaveFocus();
    expect(getComputedStyle(input())).toMatchObject({
      outlineStyle: "solid",
      outlineWidth: "3px",
      outlineOffset: "3px",
    });
    await userEvent.keyboard(" ");
    await expect.element(checkbox()).toBeChecked();
    await userEvent.keyboard(" ");
    await expect.element(checkbox()).not.toBeChecked();
  });

  test("a link in the words does not choose it", async () => {
    const onChange = vi.fn();
    await render(<Checkbox onChange={onChange}>{rules}</Checkbox>);
    await page.getByRole("link").click();
    expect(location.hash).toBe("#rules");
    expect(onChange).not.toHaveBeenCalled();
    await expect.element(checkbox()).not.toBeChecked();
    history.replaceState(null, "", location.pathname + location.search);
  });

  test("works with your own state", async () => {
    await render(<Mine />);
    await expect.element(checkbox()).toBeChecked();
    await checkbox().click();
    await expect.element(checkbox()).toHaveAccessibleName("Off");
    await expect.element(checkbox()).not.toBeChecked();
  });

  test("cannot be chosen when it is disabled", async () => {
    await render(<Checkbox disabled>Send me the letter</Checkbox>);
    label().click();
    await expect.element(checkbox()).not.toBeChecked();
    expect(getComputedStyle(label()).cursor).toBe("not-allowed");
  });
});

test("sends its values with a form, and a reset brings the start back", async () => {
  await render(
    <form aria-label="Letter">
      <Checkbox name="topics" value="books" defaultChecked>
        Books
      </Checkbox>
      <Checkbox name="topics" value="film">
        Film
      </Checkbox>
    </form>,
  );
  const form = page.getByRole("form").element() as HTMLFormElement;
  const topics = () => new FormData(form).getAll("topics");
  await page.getByText("Film").click();
  expect(topics()).toEqual(["books", "film"]);
  await page.getByText("Books").click();
  expect(topics()).toEqual(["film"]);
  form.reset();
  expect(topics()).toEqual(["books"]);
});

test("the browser stops a form without a required choice", async () => {
  await render(<Checkbox required>{rules}</Checkbox>);
  expect(input().checkValidity()).toBe(false);
  await checkbox().click();
  expect(input().checkValidity()).toBe(true);
});

describe("look", () => {
  test("shows a tick only when it is chosen", async () => {
    await render(<Checkbox>Send me the letter</Checkbox>);
    const tick = label().querySelector("svg")!;
    expect(getComputedStyle(tick).visibility).toBe("hidden");
    await checkbox().click();
    expect(getComputedStyle(tick).visibility).toBe("visible");
    expect(getComputedStyle(input()).backgroundColor).toBe("rgb(23, 23, 23)");
  });

  test.each(["default", "bevy"])("is 44px high and stays with the first line in %s", async (theme) => {
    await render(
      <div data-np-theme={theme} style={{ width: 200 }}>
        <Checkbox>I</Checkbox>
        <Checkbox hint="A hint">I have read the Donaudampfschifffahrtsgesellschaftskapitänsverein rules</Checkbox>
      </div>,
    );
    const short = checkbox().first().element();
    const long = checkbox().last().element();
    const shortLabel = short.closest("label")!.getBoundingClientRect();
    expect(shortLabel.height).toBeGreaterThanOrEqual(44);
    expect(shortLabel.width).toBeGreaterThanOrEqual(44);
    const longLabel = long.closest("label")!;
    expect(longLabel.scrollWidth).toBeLessThanOrEqual(200);
    const boxTop = (box: Element) =>
      box.getBoundingClientRect().top - box.closest("label")!.getBoundingClientRect().top;
    expect(boxTop(long)).toBeCloseTo(boxTop(short), 0);
    expect(longLabel.getBoundingClientRect().height).toBeGreaterThan(60);
  });

  test("grows with the reader's text size", async () => {
    document.documentElement.style.fontSize = "200%";
    try {
      await render(
        <div style={{ width: 288 }}>
          <Checkbox required>I agree that my letter may be cut</Checkbox>
        </div>,
      );
      expect(input().getBoundingClientRect().width).toBeCloseTo(48, 0);
      expect(label().scrollWidth).toBeLessThanOrEqual(288);
    } finally {
      document.documentElement.style.fontSize = "";
    }
  });
});
