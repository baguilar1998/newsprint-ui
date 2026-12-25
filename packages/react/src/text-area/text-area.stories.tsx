import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Field } from "../field/index.ts";
import BasicExample from "./examples/basic.tsx";
import WordCountExample from "./examples/word-count.tsx";
import { TextArea } from "./index.ts";

const meta = { title: "Components/Text area", component: TextArea, args: { "aria-label": "Letter" } } satisfies Meta<
  typeof TextArea
>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Basic: Story = { render: () => <BasicExample /> };
export const WordCount: Story = { render: () => <WordCountExample /> };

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
              <TextArea rows={2} className={className} defaultValue="A colour maker in Berlin wanted red." />
            </Field>
          ))}
          <Field label="Error" error="Write a summary.">
            <TextArea rows={2} />
          </Field>
          <Field label="Read only">
            <TextArea rows={2} readOnly value="A colour maker in Berlin wanted red." />
          </Field>
          <Field label="Disabled">
            <TextArea rows={2} disabled value="A colour maker in Berlin wanted red." />
          </Field>
        </div>
      )}
    </EveryLook>
  ),
};
