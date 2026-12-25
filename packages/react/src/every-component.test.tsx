import type { ReactElement, Ref } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { render } from "vitest-browser-react";
import * as library from "./index.ts";

const {
  Button,
  Checkbox,
  CloseIcon,
  Field,
  FieldGroup,
  Heading,
  IconButton,
  Notice,
  Radio,
  RadioGroup,
  Select,
  SkipLink,
  TagList,
  Text,
  TextArea,
  TextInput,
  TextLink,
} = library;

type ComponentName = {
  [Name in keyof typeof library]: Name extends Capitalize<Name> ? Name : never;
}[keyof typeof library];

interface SharedProps {
  // biome-ignore lint/suspicious/noExplicitAny: each component has its own element
  ref?: Ref<any>;
  className?: string;
  style?: { marginTop: number };
  id?: string;
  lang?: string;
  "data-id"?: string;
  onClick?: () => void;
}

const components: Record<ComponentName, (props: SharedProps) => ReactElement> = {
  AlertIcon: (props) => <library.AlertIcon {...props} />,
  Button: (props) => <Button {...props}>Save</Button>,
  Checkbox: (props) => <Checkbox {...props}>Send me the newsletter</Checkbox>,
  CheckIcon: (props) => <library.CheckIcon {...props} />,
  ChevronDownIcon: (props) => <library.ChevronDownIcon {...props} />,
  CloseIcon: (props) => <CloseIcon {...props} />,
  Field: (props) => (
    <Field label="Email" {...props}>
      <TextInput />
    </Field>
  ),
  FieldGroup: (props) => (
    <FieldGroup label="Topics" {...props}>
      <Field label="Other">
        <TextInput />
      </Field>
    </FieldGroup>
  ),
  Heading: (props) => <Heading {...props}>After the wave</Heading>,
  IconButton: (props) => (
    <IconButton label="Close" {...props}>
      <CloseIcon />
    </IconButton>
  ),
  Notice: (props) => <Notice {...props}>The museum is closed today.</Notice>,
  Radio: (props) => (
    <Radio value="weekly" {...props}>
      Weekly
    </Radio>
  ),
  RadioGroup: (props) => (
    <RadioGroup label="How often?" defaultValue="weekly" {...props}>
      <Radio value="daily">Daily</Radio>
      <Radio value="weekly">Weekly</Radio>
    </RadioGroup>
  ),
  SearchIcon: (props) => <library.SearchIcon {...props} />,
  Select: (props) => (
    <Select aria-label="Topic" {...props}>
      <option>Books</option>
    </Select>
  ),
  ShareIcon: (props) => <library.ShareIcon {...props} />,
  SkipLink: (props) => <SkipLink {...props} />,
  TagList: (props) => (
    <TagList {...props}>
      <TextLink href="#ink">Ink</TextLink>
    </TagList>
  ),
  Text: (props) => <Text {...props}>A deep blue.</Text>,
  TextArea: (props) => <TextArea aria-label="Letter" {...props} />,
  TextInput: (props) => <TextInput aria-label="Email" {...props} />,
  TextLink: (props) => (
    <TextLink href="#blue" {...props}>
      Blue
    </TextLink>
  ),
};

test("every component is in this check", () => {
  const exported = Object.keys(library).filter((name) => /^[A-Z]/.test(name));
  expect(Object.keys(components).sort()).toEqual(exported.sort());
});

describe.each(Object.entries(components))("%s", (_, component) => {
  test("passes ref, class, style, events and other attributes to one element", async () => {
    let element: HTMLElement | null = null;
    const onClick = vi.fn();
    await render(
      component({
        ref: (node: HTMLElement | null) => {
          element = node;
        },
        className: "mine",
        style: { marginTop: 7 },
        id: "my-id",
        lang: "fr",
        "data-id": "1",
        onClick,
      }),
    );
    const found = document.getElementById("my-id")!;
    expect(element).toBe(found);
    expect(found).toHaveClass("mine");
    expect(found.getAttribute("class")).toMatch(/^np-/);
    expect(found).toHaveAttribute("lang", "fr");
    expect(found).toHaveAttribute("data-id", "1");
    expect(found.style.marginTop).toBe("7px");
    found.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("a site's own CSS wins", async () => {
    await render(
      <>
        <style>{".mine { letter-spacing: 7px }"}</style>
        {component({ className: "mine", id: "my-id" })}
      </>,
    );
    expect(getComputedStyle(document.getElementById("my-id")!).letterSpacing).toBe("7px");
  });

  test("the server's HTML starts in the browser without a mismatch", async () => {
    const onError = vi.spyOn(console, "error");
    const container = document.body.appendChild(document.createElement("div"));
    const app = component({ id: "my-id" });
    container.innerHTML = renderToString(app);
    const fromServer = document.getElementById("my-id");
    const root = hydrateRoot(container, app, { onRecoverableError: (error) => console.error(error) });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(document.getElementById("my-id")).toBe(fromServer);
    expect(onError).not.toHaveBeenCalled();
    root.unmount();
    container.remove();
    onError.mockRestore();
  });
});
