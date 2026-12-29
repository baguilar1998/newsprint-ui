import { useState } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, onTestFinished, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { render } from "vitest-browser-react";
import { pressTab } from "../../test/keyboard.ts";
import { Checkbox } from "../checkbox/index.ts";
import { Field, FieldGroup } from "../field/index.ts";
import { Radio, RadioGroup } from "../radio-group/index.ts";
import { TextArea } from "../text-area/index.ts";
import { TextInput } from "../text-input/index.ts";
import Branch from "./examples/branch.tsx";
import OtherWords from "./examples/other-words.tsx";
import Quiz from "./examples/quiz.tsx";
import { Questionnaire, type QuestionnaireProps } from "./index.ts";

beforeEach(() => page.viewport(800, 900));

afterEach(() => {
  document.documentElement.style.fontSize = "";
  scrollTo({ top: 0, behavior: "instant" });
});

const button = (name: string) => page.getByRole("button", { name, exact: true });
const radio = (name: string) => page.getByRole("radio", { name });
const box = (name: string) => page.getByRole("textbox", { name });
const form = () => document.querySelector("form") as HTMLFormElement;
const answers = () => Object.fromEntries(new FormData(form()));
const count = () => document.querySelector(".np-questionnaire-count span")?.textContent;
const stops = (event: { preventDefault: () => void }) => event.preventDefault();

const room = (
  <RadioGroup key="room" label="Which room?" name="room" required>
    <Radio value="paper">Paper</Radio>
    <Radio value="quilts">Quilts</Radio>
  </RadioGroup>
);
const city = (
  <Field key="city" label="Which city?">
    <TextInput name="city" />
  </Field>
);
const letter = (
  <Field key="letter" label="Anything else?">
    <TextArea name="letter" />
  </Field>
);

const three = (props: QuestionnaireProps = {}) => (
  <Questionnaire onSubmit={stops} {...props}>
    {room}
    {city}
    {letter}
  </Questionnaire>
);

function Changing() {
  const [asks, setAsks] = useState(false);
  return (
    <Questionnaire errorText={() => "Write it."}>
      {asks && (
        <Field label="Why?" required>
          <TextInput name="why" />
        </Field>
      )}
      {city}
      <Checkbox name="asks" onChange={(event) => setAsks(event.target.checked)}>
        Ask me why
      </Checkbox>
    </Questionnaire>
  );
}

describe("moving through the questions", () => {
  test("shows one at a time, with a count, and keeps every answer in the form", async () => {
    const onSubmit = vi.fn(stops);
    await render(three({ onSubmit }));
    expect(count()).toBe("Question 1 of 3");
    await expect.element(button("Back")).not.toBeInTheDocument();
    await expect.element(box("Which city?")).not.toBeInTheDocument();

    await radio("Quilts").click();
    await button("Next").click();
    expect(count()).toBe("Question 2 of 3");
    await box("Which city?").fill("Oaxaca");
    await button("Next").click();
    expect(count()).toBe("Question 3 of 3");
    await expect.element(button("Next")).not.toBeInTheDocument();
    await box("Anything else?").fill("No");

    await button("Back").click();
    await expect.element(box("Which city?")).toHaveValue("Oaxaca");
    await button("Back").click();
    await expect.element(radio("Quilts")).toBeChecked();

    expect(onSubmit).not.toHaveBeenCalled();
    await button("Next").click();
    await button("Next").click();
    await button("Send").click();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(answers()).toEqual({ room: "quilts", city: "Oaxaca", letter: "No" });
  });

  test("focus goes to the first answer, or to the chosen one", async () => {
    await render(three());
    await radio("Quilts").click();
    await button("Next").click();
    await expect.element(box("Which city?")).toHaveFocus();
    await button("Back").click();
    await expect.element(radio("Quilts")).toHaveFocus();
  });

  test("a question without a control gets focus itself", async () => {
    await render(
      <Questionnaire>
        {city}
        <p>Now look at the picture.</p>
      </Questionnaire>,
    );
    await button("Next").click();
    expect(document.activeElement).toHaveClass("np-question");
    expect(document.activeElement).toHaveTextContent("Now look at the picture.");
  });

  test("the count names the question for screen readers", async () => {
    await render(three());
    await expect.element(page.getByRole("group", { name: "Question 1 of 3" })).toBeVisible();
  });

  test("Enter goes on, and only the last one sends", async () => {
    const onSubmit = vi.fn(stops);
    await render(
      <Questionnaire onSubmit={onSubmit}>
        {room}
        {city}
        <Field label="Your name">
          <TextInput name="name" />
        </Field>
      </Questionnaire>,
    );
    await pressTab();
    await userEvent.keyboard(" {Enter}");
    await expect.element(box("Which city?")).toHaveFocus();
    await userEvent.keyboard("Turku{Enter}");
    await expect.element(box("Your name")).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  test("Enter in a text area makes a new line", async () => {
    await render(
      <Questionnaire>
        {letter}
        {city}
      </Questionnaire>,
    );
    await box("Anything else?").click();
    await userEvent.keyboard("One{Enter}Two");
    await expect.element(box("Anything else?")).toHaveValue("One\nTwo");
    expect(count()).toBe("Question 1 of 2");
  });

  test("holding Enter moves only one question on", async () => {
    await render(three());
    await radio("Paper").click();
    await button("Next").click();
    const held = new KeyboardEvent("keydown", { key: "Enter", repeat: true, bubbles: true, cancelable: true });
    document.activeElement!.dispatchEvent(held);
    expect(held.defaultPrevented).toBe(true);
  });

  test("a double click does not skip a question", async () => {
    const onSubmit = vi.fn(stops);
    await render(
      <Questionnaire onSubmit={onSubmit}>
        {city}
        {letter}
      </Questionnaire>,
    );
    await button("Next").dblClick();
    expect(count()).toBe("Question 2 of 2");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test("one question has no count and no Next", async () => {
    await render(<Questionnaire>{city}</Questionnaire>);
    expect(count()).toBeUndefined();
    await expect.element(button("Send")).toBeVisible();
  });

  test("the top of a question comes into view, and nothing moves when it already is", async () => {
    await page.viewport(400, 500);
    await render(
      <div style={{ paddingBlock: 300 }}>
        <Questionnaire>
          <div>
            <div style={{ height: 1200 }} />
            {city}
          </div>
          {letter}
          {room}
        </Questionnaire>
      </div>,
    );
    button("Next").element().scrollIntoView({ block: "end", behavior: "instant" });
    await button("Next").click();
    const { top } = form().getBoundingClientRect();
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(250);
    scrollBy({ top: -50, behavior: "instant" });
    const before = scrollY;
    // A click by the test itself could scroll.
    (button("Next").element() as HTMLElement).click();
    expect(count()).toBe("Question 3 of 3");
    expect(scrollY).toBe(before);
  });
});

describe("answers that are wrong", () => {
  test("stop the reader, with the error in the field's own style", async () => {
    await render(three({ errorText: () => "Choose a room." }));
    await button("Next").click();
    expect(count()).toBe("Question 1 of 3");
    const group = page.getByRole("radiogroup");
    await expect.element(group).toHaveAccessibleDescription("Choose a room.");
    await expect.element(group).toHaveAttribute("aria-invalid", "true");
    await expect.element(radio("Paper")).toHaveFocus();
    await radio("Paper").click();
    await expect.element(page.getByText("Choose a room.")).not.toBeInTheDocument();
    await button("Next").click();
    expect(count()).toBe("Question 2 of 3");
  });

  test("use the words of the browser without errorText", async () => {
    await render(three());
    await button("Next").click();
    const { validationMessage } = radio("Paper").element() as HTMLInputElement;
    expect(validationMessage).not.toBe("");
    await expect.element(page.getByRole("radiogroup")).toHaveAccessibleDescription(validationMessage);
  });

  test("show all at once, each at its own field", async () => {
    await render(
      <Questionnaire errorText={({ name, validity }) => `${name}: ${validity.valueMissing ? "empty" : "wrong"}`}>
        <FieldGroup label="Who are you?">
          <Field label="Name" required>
            <TextInput name="name" />
          </Field>
          <Field label="Email">
            <TextInput name="email" type="email" defaultValue="ines" />
          </Field>
          <Checkbox name="rules" required>
            I agree
          </Checkbox>
        </FieldGroup>
      </Questionnaire>,
    );
    await button("Send").click();
    await expect.element(box("Name")).toHaveAccessibleDescription("name: empty");
    await expect.element(box("Name")).toHaveFocus();
    await expect.element(box("Email")).toHaveAccessibleDescription("email: wrong");
    await expect.element(page.getByRole("checkbox")).toHaveAccessibleDescription("rules: empty");
    await userEvent.click(page.getByRole("checkbox").element().closest("label")!);
    await expect.element(page.getByText("rules: empty")).not.toBeInTheDocument();
    await expect.element(page.getByText("email: wrong")).toBeVisible();
  });

  test("are read out when focus was already there", async () => {
    await render(
      <Questionnaire errorText={() => "Write a city."}>
        <Field label="Which city?" required>
          <TextInput name="city" />
        </Field>
        {letter}
      </Questionnaire>,
    );
    await box("Which city?").click();
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getByRole("alert")).toHaveTextContent("Write a city.");
    await userEvent.keyboard("T");
    await expect.element(page.getByRole("alert")).toHaveTextContent("");
  });

  test("a field's own error wins", async () => {
    await render(
      <Questionnaire errorText={() => "From the form"}>
        <Field label="Which city?" required error="From the site">
          <TextInput name="city" />
        </Field>
      </Questionnaire>,
    );
    await button("Send").click();
    await expect.element(box("Which city?")).toHaveAccessibleDescription("From the site");
  });

  test("a control without a Field gets the browser's own bubble", async () => {
    await render(
      <Questionnaire>
        <input aria-label="Alone" required />
      </Questionnaire>,
    );
    const alone = box("Alone").element() as HTMLInputElement;
    // A real bubble stays open in Firefox and is in the way of the next tests.
    const report = vi.spyOn(alone, "reportValidity").mockReturnValue(false);
    await button("Send").click();
    expect(report).toHaveBeenCalledTimes(1);
  });

  test("do not stop the way back, and stop the end when a question before is wrong", async () => {
    await render(<Changing />);
    await button("Next").click();
    await page.getByText("Ask me why").click();
    expect(count()).toBe("Question 3 of 3");
    await button("Send").click();
    expect(count()).toBe("Question 1 of 3");
    await expect.element(box("Why?")).toHaveFocus();
    await expect.element(box("Why?")).toHaveAccessibleDescription("Write it.");
  });

  test("are not looked for with noValidate", async () => {
    await render(three({ noValidate: true }));
    await button("Next").click();
    expect(count()).toBe("Question 2 of 3");
  });
});

test("a question can depend on an answer", async () => {
  await render(<Branch />);
  expect(count()).toBe("Question 1 of 3");
  await radio("No").click();
  expect(count()).toBe("Question 1 of 2");
  await button("Next").click();
  await expect.element(page.getByRole("radiogroup", { name: "Do you buy the paper too?" })).toBeVisible();
});

test("every word can be replaced, and their order", async () => {
  await render(<OtherWords />);
  await expect.element(page.getByText("Sur 2 questions, la 1re")).toBeVisible();
  await button("Continuer").click();
  await expect.element(page.getByText("Choisissez une réponse.")).toBeVisible();
  await radio("Oui").click();
  await button("Continuer").click();
  await expect.element(button("Revenir")).toBeVisible();
  await button("Envoyer").click();
  await expect.element(box("D’où venez-vous ?")).toHaveAccessibleDescription("Écrivez le nom d’une ville.");
});

describe("the end", () => {
  test("the result takes the place of the questions and gets focus, and leaves for a new start", async () => {
    await render(<Quiz />);
    await radio("Before breakfast").click();
    await button("Next").click();
    await radio("The light").click();
    await button("Show my painter").click();
    await expect.element(page.getByRole("heading", { name: "Claude Monet" })).toBeVisible();
    expect(document.activeElement).toHaveClass("np-questionnaire-result");
    await expect.element(radio("The light")).not.toBeInTheDocument();
    await button("Start again").click();
    expect(count()).toBe("Question 1 of 2");
    await expect.element(radio("Before breakfast")).toHaveFocus();
    await expect.element(radio("Before breakfast")).not.toBeChecked();
  });

  test("a result that is there from the start does not take focus", async () => {
    await render(three({ result: "Thank you" }));
    await expect.element(page.getByText("Thank you")).toBeVisible();
    expect(document.activeElement).toBe(document.body);
  });

  test("a result that comes late does not take focus from another part of the page", async () => {
    const screen = await render(
      <>
        {three()}
        <input aria-label="Search" />
      </>,
    );
    await box("Search").click();
    await screen.rerender(
      <>
        {three({ result: "Thank you" })}
        <input aria-label="Search" />
      </>,
    );
    await expect.element(page.getByText("Thank you")).toBeVisible();
    await expect.element(box("Search")).toHaveFocus();
  });

  test("an action gets the answers, shows that it is sending, and keeps the answers if it brings no result", async () => {
    let finish = () => {};
    const action = vi.fn(
      (_: FormData) =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    await render(
      <Questionnaire action={action}>
        {city}
        {letter}
      </Questionnaire>,
    );
    await box("Which city?").fill("Turku");
    await button("Next").click();
    expect(action).not.toHaveBeenCalled();
    await button("Send").click();
    await expect.element(button("Sending…")).toHaveAttribute("aria-disabled", "true");
    expect(Object.fromEntries(action.mock.calls[0]![0])).toEqual({ city: "Turku", letter: "" });
    finish();
    await expect.element(button("Send")).not.toHaveAttribute("aria-disabled");
    expect(answers()).toEqual({ city: "Turku", letter: "" });
    form().reset();
    expect(answers()).toEqual({ city: "", letter: "" });
  });
});

describe("before JavaScript starts", () => {
  function showServerHtml(app = three()) {
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(app);
    onTestFinished(() => container.remove());
    return container;
  }

  const finishWaiting = () => {
    for (const animation of document.getAnimations()) animation.finish();
  };

  test("a page that is late shows every question and a button that sends", async () => {
    showServerHtml();
    await expect.element(page.getByRole("radiogroup")).toBeVisible();
    await expect.element(box("Which city?")).not.toBeInTheDocument();
    await expect.element(button("Send")).not.toBeInTheDocument();
    finishWaiting();
    await expect.element(page.getByRole("radiogroup")).toBeVisible();
    await expect.element(box("Which city?")).toBeVisible();
    await expect.element(box("Anything else?")).toBeVisible();
    await expect.element(button("Send")).toBeVisible();
    await expect.element(page.getByText("Question 1 of 3")).not.toBeVisible();
    expect(form().noValidate).toBe(false);
    expect(form().checkValidity()).toBe(false);
    await radio("Paper").click();
    expect(form().checkValidity()).toBe(true);
  });

  test("the first question stays where it is when the page starts", async () => {
    const onError = vi.spyOn(console, "error");
    const container = showServerHtml();
    const top = () => page.getByRole("radiogroup").element().getBoundingClientRect().top;
    const height = () => form().getBoundingClientRect().height;
    const before = [top(), height()];
    const root = hydrateRoot(container, three());
    await expect.element(button("Next")).toBeVisible();
    expect([top(), height()]).toEqual(before);
    expect(onError).not.toHaveBeenCalled();
    root.unmount();
    onError.mockRestore();
  });

  test("it starts at the question that the reader is in, with the answers", async () => {
    const container = showServerHtml();
    finishWaiting();
    await radio("Quilts").click();
    await box("Which city?").fill("Kanazawa");
    const root = hydrateRoot(container, three());
    await expect.element(button("Next")).toBeVisible();
    expect(count()).toBe("Question 2 of 3");
    await expect.element(box("Which city?")).toHaveFocus();
    expect(answers()).toEqual({ room: "quilts", city: "Kanazawa", letter: "" });
    root.unmount();
  });
});

describe("the look", () => {
  test("the question is large, and the labels of fields inside it are not", async () => {
    await render(
      <Questionnaire>
        <FieldGroup label="Who are you?">
          <Field label="Your name">
            <TextInput />
          </Field>
        </FieldGroup>
      </Questionnaire>,
    );
    const sizeOf = (words: string) => getComputedStyle(page.getByText(words).element()).fontSize;
    expect(sizeOf("Who are you?")).toBe("32px");
    expect(sizeOf("Your name")).toBe("17px");
  });

  test("the line grows with the count, from the side where reading starts", async () => {
    await render(<div dir="rtl">{three()}</div>);
    const line = document.querySelector(".np-questionnaire-line")!.getBoundingClientRect();
    const all = document.querySelector(".np-questionnaire-count")!.getBoundingClientRect();
    expect(line.width).toBeCloseTo(all.width / 3, 0);
    expect(line.right).toBeCloseTo(all.right, 0);
  });

  test("long words stay in 288px with text twice as large, and the buttons are at least 44px high", async () => {
    document.documentElement.style.fontSize = "200%";
    const long = "Donaudampfschifffahrtsgesellschaftskapitän";
    await render(
      <div style={{ width: 288 }}>
        <Questionnaire countText={() => long} nextText={long} backText={long}>
          {city}
          <RadioGroup label={`${long}?`} required>
            <Radio value="a">{long}</Radio>
          </RadioGroup>
          {letter}
        </Questionnaire>
      </div>,
    );
    await button(long).click();
    expect(form().scrollWidth).toBeLessThanOrEqual(288);
    for (const element of form().querySelectorAll("button")) {
      const { width, height } = element.getBoundingClientRect();
      expect(height).toBeGreaterThanOrEqual(44);
      expect(width).toBeLessThanOrEqual(288);
    }
  });
});
