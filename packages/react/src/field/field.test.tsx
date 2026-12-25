import { useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { Select } from "../select/index.ts";
import { TextArea } from "../text-area/index.ts";
import { TextInput } from "../text-input/index.ts";
import ErrorAfterSending from "./examples/error.tsx";
import YourOwnControl from "./examples/your-own-control.tsx";
import { Field, FieldGroup } from "./index.ts";

function Title() {
  const [error, setError] = useState("");
  return (
    <Field label="Title" error={error}>
      <TextInput onChange={(event) => setError(event.target.value ? "" : "Write a title.")} />
    </Field>
  );
}

const controls = [
  { name: "text input", role: "textbox", control: <TextInput /> },
  { name: "text input with a fixed character", role: "textbox", control: <TextInput before="@" /> },
  { name: "text area", role: "textbox", control: <TextArea /> },
  { name: "select", role: "combobox", control: <Select /> },
] as const;

describe.each(controls)("a field with a $name", ({ role, control }) => {
  test("reads out the label, then the error and the hint", async () => {
    await render(
      <Field label="Email" hint="For your letter." error="Write an email." required>
        {control}
      </Field>,
    );
    const element = page.getByRole(role);
    await expect.element(element).toHaveAccessibleName("Email");
    await expect.element(element).toHaveAccessibleDescription("Write an email. For your letter.");
    await expect.element(element).toBeInvalid();
    await expect.element(element).toBeRequired();
  });

  test("says nothing extra when nothing is wrong", async () => {
    await render(<Field label="Email">{control}</Field>);
    const element = page.getByRole(role).element();
    for (const name of ["aria-describedby", "aria-invalid", "required"]) {
      expect(element.hasAttribute(name), name).toBe(false);
    }
  });

  test("a click on the label moves to the control", async () => {
    await render(<Field label="Email">{control}</Field>);
    await page.getByText("Email").click();
    await expect.element(page.getByRole(role)).toHaveFocus();
  });
});

test("the visible word for a required field can be replaced and is not read out twice", async () => {
  await render(
    <Field label="Nom" required requiredText="Obligatoire">
      <TextInput />
    </Field>,
  );
  await expect.element(page.getByText("Obligatoire")).toBeVisible();
  await expect.element(page.getByRole("textbox")).toHaveAccessibleName("Nom");
});

test("a hidden label is still read out", async () => {
  await render(
    <Field label="Link 1" hideLabel>
      <TextInput />
    </Field>,
  );
  await expect.element(page.getByRole("textbox", { name: "Link 1" })).toBeVisible();
  expect(page.getByText("Link 1").element().getBoundingClientRect().width).toBeLessThanOrEqual(1);
});

test("an error that comes and goes stays tied to the control", async () => {
  await render(<Title />);
  const input = page.getByRole("textbox");
  await input.fill("Blue");
  await input.clear();
  await expect.element(input).toHaveAccessibleDescription("Write a title.");
  await input.fill("Berlin");
  await expect.element(input).toHaveAccessibleDescription("");
  await expect.element(input).toBeValid();
});

test("sending with a mistake moves to the field and its error", async () => {
  await render(<ErrorAfterSending />);
  await page.getByRole("button", { name: "Subscribe" }).click();
  const input = page.getByRole("textbox", { name: "Your email" });
  await expect.element(input).toHaveFocus();
  await expect.element(input).toHaveAccessibleDescription("Write an email, such as ines@example.com.");
});

test("your own control gets the label and the hint", async () => {
  await render(<YourOwnControl />);
  const slider = page.getByRole("slider", { name: "Print size" });
  await expect.element(slider).toHaveAccessibleDescription("The longest side, in centimetres.");
});

test("your own id and description are kept", async () => {
  await render(
    <>
      <p id="more">Sent on Sundays.</p>
      <Field label="Email" hint="For your letter." controlId="email">
        <TextInput aria-describedby="more" />
      </Field>
    </>,
  );
  const input = page.getByRole("textbox");
  await expect.element(input).toHaveAttribute("id", "email");
  await expect.element(input).toHaveAccessibleDescription("For your letter. Sent on Sundays.");
});

test("a group reads out its question, error and hint, and leaves the names of its fields alone", async () => {
  await render(
    <FieldGroup label="Links" hint="Up to two." error="Link 2 does not work.">
      <Field label="Link 1" hideLabel>
        <TextInput />
      </Field>
      <Field label="Link 2" hideLabel>
        <TextInput />
      </Field>
    </FieldGroup>,
  );
  const group = page.getByRole("group", { name: "Links" });
  await expect.element(group).toHaveAccessibleDescription("Link 2 does not work. Up to two.");
  await expect.element(group.getByRole("textbox", { name: "Link 2" })).toBeVisible();
});

test("a required group says so in its name, because a fieldset has no other way", async () => {
  await render(
    <FieldGroup label="Links" required>
      <TextInput aria-label="Link 1" />
    </FieldGroup>,
  );
  await expect.element(page.getByRole("group", { name: /^Links\s+Required$/ })).toBeVisible();
});

test("the form sends what was filled in", async () => {
  const send = vi.fn();
  await render(
    <form
      onSubmit={(event) => {
        event.preventDefault();
        send(Object.fromEntries(new FormData(event.currentTarget)));
      }}
    >
      <Field label="Name">
        <TextInput name="name" before="@" />
      </Field>
      <Field label="Letter">
        <TextArea name="letter" />
      </Field>
      <Field label="Section">
        <Select name="section">
          <option>Art</option>
          <option>Books</option>
        </Select>
      </Field>
      <button type="submit">Send</button>
    </form>,
  );
  await page.getByLabelText("Name").fill("ines");
  await page.getByLabelText("Letter").fill("Dear editor");
  await userEvent.selectOptions(page.getByLabelText("Section"), "Books");
  await page.getByRole("button").click();
  expect(send).toHaveBeenCalledWith({ name: "ines", letter: "Dear editor", section: "Books" });
});

test("nothing sticks out on a narrow phone with large text", async () => {
  await render(
    <div data-testid="phone" style={{ width: 288, "--np-text-base": "2rem", "--np-text-small": "1.75rem" } as object}>
      <Field
        label="Donaudampfschifffahrtsgesellschaftskapitän"
        hint="Donaudampfschifffahrtsgesellschaft"
        error="Donaudampfschifffahrtsgesellschaftskapitän fehlt"
        required
      >
        <TextInput before="@" />
      </Field>
      <Select variant="text" aria-label="Order">
        <option>Donaudampfschifffahrtsgesellschaftskapitän</option>
      </Select>
    </div>,
  );
  const phone = page.getByTestId("phone").element();
  expect(phone.scrollWidth).toBeLessThanOrEqual(288);
});

test("the label works in server HTML, before and after React takes over", async () => {
  const report = vi.spyOn(console, "error");
  const app = (
    <FieldGroup label="Links">
      <Field label="Link 1" hint="A full address." error="Add https://.">
        <TextInput before="@" />
      </Field>
    </FieldGroup>
  );
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(app);
  const input = page.getByRole("textbox", { name: "Link 1" });
  await expect.element(input).toHaveAccessibleDescription("Add https://. A full address.");
  const fromServer = input.element();
  const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(input.element()).toBe(fromServer);
  await expect.element(input).toHaveAccessibleDescription("Add https://. A full address.");
  expect(report).not.toHaveBeenCalled();
  report.mockRestore();
  root.unmount();
  container.remove();
});
