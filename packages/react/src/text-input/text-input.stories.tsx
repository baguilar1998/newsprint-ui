import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Field } from "../field/index.ts";
import BasicExample from "./examples/basic.tsx";
import BeforeExample from "./examples/before.tsx";
import DisabledExample from "./examples/disabled.tsx";
import LimitsExample from "./examples/limits.tsx";
import OtherLanguageExample from "./examples/other-language.tsx";
import ReadOnlyExample from "./examples/read-only.tsx";
import TypeExample from "./examples/type.tsx";
import { TextInput } from "./index.ts";

const meta = { title: "Components/Text input", component: TextInput, args: { "aria-label": "Title" } } satisfies Meta<
  typeof TextInput
>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Basic: Story = { render: () => <BasicExample /> };
export const Before: Story = { render: () => <BeforeExample /> };
export const ReadOnly: Story = { render: () => <ReadOnlyExample /> };
export const Disabled: Story = { render: () => <DisabledExample /> };
export const Type: Story = { render: () => <TypeExample /> };
export const Limits: Story = { render: () => <LimitsExample /> };
export const OtherLanguage: Story = { render: () => <OtherLanguageExample /> };

export const OpenCalendar: Story = {
  render: () => (
    <div style={{ minHeight: "32rem" }}>
      <LimitsExample />
    </div>
  ),
  play: async ({ canvas, userEvent }) => userEvent.click(canvas.getByRole("button", { name: "Choose a date" })),
};

export const OpenCalendarFromRightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar" data-np-block="teal" style={{ minHeight: "32rem", padding: "var(--np-space-4)" }}>
      <Field label="يوم الزيارة">
        <TextInput type="date" defaultValue="2026-12-18" dateWords={{ open: "اختر تاريخًا" }} />
      </Field>
    </div>
  ),
  play: async ({ canvas, userEvent }) => userEvent.click(canvas.getByRole("button", { name: "اختر تاريخًا" })),
};

const states = [
  { name: "At rest", className: "" },
  { name: "Mouse over", className: "is-hover" },
  { name: "Keyboard focus", className: "is-focus" },
];

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          {states.map(({ name, className }) => (
            <Field key={name} label={`${place}, ${name.toLowerCase()}`}>
              <TextInput className={className} defaultValue="Berlin blue" />
            </Field>
          ))}
          <Field label="Empty, with an example">
            <TextInput placeholder="Berlin blue" />
          </Field>
          <Field label="With a fixed character">
            <TextInput before="@" defaultValue="ines-calloway" />
          </Field>
          <Field label="Fixed character and error" error="Someone has this name. Try another.">
            <TextInput before="@" defaultValue="ines" />
          </Field>
          <Field label="Error" error="Write a title.">
            <TextInput />
          </Field>
          <Field label="Read only">
            <TextInput readOnly value="https://example.com/draft" />
          </Field>
          <Field label="Disabled">
            <TextInput disabled value="berlin-blue" />
          </Field>
          <Field label="Date">
            <TextInput type="date" defaultValue="2026-12-18" />
          </Field>
          <Field label="Date and error" error="Choose a day in 2027.">
            <TextInput type="date" defaultValue="2026-12-18" />
          </Field>
          <Field label="Date, read only">
            <TextInput type="date" readOnly value="2026-12-18" />
          </Field>
          <Field label="Date, disabled">
            <TextInput type="date" disabled value="2026-12-18" />
          </Field>
          <Field label="Picture">
            <TextInput type="file" />
          </Field>
        </div>
      )}
    </EveryLook>
  ),
};
