import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Field } from "../field/index.ts";
import BasicExample from "./examples/basic.tsx";
import GroupsExample from "./examples/groups.tsx";
import OrderExample from "./examples/text.tsx";
import { Select } from "./index.ts";

const meta = {
  title: "Components/Select",
  component: Select,
  args: { "aria-label": "Section", children: <option>Books</option> },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const Basic: Story = { render: () => <BasicExample /> };
export const Groups: Story = { render: () => <GroupsExample /> };
export const Order: Story = { render: () => <OrderExample /> };

const options = ["Books", "Photography", "Buildings and the people who draw them for a living"].map((name) => (
  <option key={name}>{name}</option>
));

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
              <Select className={className}>{options}</Select>
            </Field>
          ))}
          <Field label="Long choice">
            <Select defaultValue="Buildings and the people who draw them for a living">{options}</Select>
          </Field>
          <Field label="Error" error="Choose a section.">
            <Select>{options}</Select>
          </Field>
          <Field label="Disabled">
            <Select disabled>{options}</Select>
          </Field>
          <Field label="More than one">
            <Select multiple defaultValue={["Books"]} size={3}>
              {options}
            </Select>
          </Field>
          {states.map(({ name, className }) => (
            <Select key={name} variant="text" aria-label={`Order, ${name}`} className={className}>
              <option>Newest first</option>
              <option>Oldest</option>
            </Select>
          ))}
          <Select variant="text" disabled aria-label="Order, disabled">
            <option>Newest first</option>
          </Select>
        </div>
      )}
    </EveryLook>
  ),
};
