import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Select } from "../select/index.ts";
import { TextArea } from "../text-area/index.ts";
import { TextInput } from "../text-input/index.ts";
import ErrorAfterSendingExample from "./examples/error.tsx";
import HiddenLabelsExample from "./examples/hide-label.tsx";
import LabelAndHintExample from "./examples/label-and-hint.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import RequiredExample from "./examples/required.tsx";
import YourOwnControlExample from "./examples/your-own-control.tsx";
import { Field, FieldGroup } from "./index.ts";

const meta = {
  title: "Components/Field",
  component: Field,
  args: { label: "Email", children: <TextInput type="email" /> },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const LabelAndHint: Story = { render: () => <LabelAndHintExample /> };
export const ErrorAfterSending: Story = { render: () => <ErrorAfterSendingExample /> };
export const Required: Story = { render: () => <RequiredExample /> };
export const HiddenLabels: Story = { render: () => <HiddenLabelsExample /> };
export const YourOwnControl: Story = { render: () => <YourOwnControlExample /> };

export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <Field
        label="Name of the Donaudampfschifffahrtsgesellschaftskapitän who first told you this story"
        hint="As it is written on the photograph, the letter or the page that you are quoting from."
        error="Write a name. If you do not know it, write Unknown, and tell us where you looked."
        required
      >
        <TextInput />
      </Field>
    </div>
  ),
};

const form = { display: "grid", gap: "var(--np-space-6)" };

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={form}>
          <Field label={place}>
            <TextInput />
          </Field>
          <Field label="With a hint" hint="We only use it to send your letter.">
            <TextInput placeholder="ines@example.com" />
          </Field>
          <Field label="Required" required>
            <Select>
              <option>Books</option>
            </Select>
          </Field>
          <Field label="With an error" hint="Between 10 and 200 words." error="Write at least 10 words." required>
            <TextArea rows={2} defaultValue="Dear editor," />
          </Field>
          <FieldGroup label="A group" hint="Up to two links." error="The second link does not work.">
            <Field label="Link 1" hideLabel>
              <TextInput defaultValue="https://example.com" />
            </Field>
            <Field label="Link 2" hideLabel>
              <TextInput defaultValue="https//example" aria-invalid />
            </Field>
          </FieldGroup>
        </div>
      )}
    </EveryLook>
  ),
};
