import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import DisabledExample from "./examples/disabled.tsx";
import GroupExample from "./examples/group.tsx";
import HoverLineExample from "./examples/hover-line.tsx";
import LinkExample from "./examples/link.tsx";
import LoadingExample from "./examples/loading.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import SelectedExample from "./examples/selected.tsx";
import TextExample from "./examples/text.tsx";
import { Button, type ButtonProps } from "./index.ts";

const row: CSSProperties = { display: "flex", flexWrap: "wrap", gap: "var(--np-space-2)" };

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Save this story" },
  argTypes: {
    variant: { control: "inline-radio", options: ["quiet", "main", "text"] },
    hover: { control: "inline-radio", options: ["underline", "line"] },
  },
  decorators: [
    (Story) => (
      <div style={row}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Quiet: Story = {};
export const Main: Story = { args: { variant: "main", children: "Subscribe" } };
export const Group: Story = { render: () => <GroupExample /> };
export const TextOnly: Story = {
  render: () => (
    <div style={{ ...row, gap: "var(--np-space-4)" }}>
      <TextExample />
    </div>
  ),
};
export const HoverLine: Story = { render: () => <HoverLineExample /> };
export const Selected: Story = { render: () => <SelectedExample /> };
export const Loading: Story = { render: () => <LoadingExample /> };
export const Disabled: Story = { render: () => <DisabledExample /> };
export const LinkThatLooksLikeAButton: Story = { render: () => <LinkExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const LongWords: Story = {
  args: { children: "Read the whole interview with the printmakers of the Sumida river" },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
};

const states: { name: string; props: ButtonProps }[] = [
  { name: "At rest", props: {} },
  { name: "Hover", props: { className: "is-hover" } },
  { name: "Hover line", props: { className: "is-hover", hover: "line" } },
  { name: "Focus", props: { className: "is-focus" } },
  { name: "Pressed", props: { className: "is-pressed" } },
  { name: "Selected", props: { "aria-pressed": true } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Loading", props: { loading: true, loadingText: "Saving…" } },
];

const cell: CSSProperties = { padding: "var(--np-space-3) var(--np-space-3) var(--np-space-3) 0", textAlign: "left" };

function States({ place }: { place: string }) {
  return (
    <table
      style={{ borderCollapse: "collapse", fontFamily: "var(--np-font-control)", fontSize: "var(--np-text-base)" }}
    >
      <thead>
        <tr>
          <th style={cell}>{place}</th>
          <th style={cell}>Main</th>
          <th style={cell}>Quiet</th>
          <th style={cell}>Text</th>
        </tr>
      </thead>
      <tbody>
        {states.map(({ name, props }) => (
          <tr key={name} style={{ borderTop: "1px solid var(--np-color-line)" }}>
            <th scope="row" style={{ ...cell, width: "6rem", fontWeight: 400 }}>
              {name}
            </th>
            {(["main", "quiet", "text"] as const).map((variant) => (
              <td key={variant} style={cell}>
                <Button {...props} variant={variant}>
                  Save
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const EveryState: Story = {
  parameters: everyLook,
  decorators: [],
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ position: "relative", overflowX: "auto", margin: -8, padding: 8 }}>
          <States place={place} />
        </div>
      )}
    </EveryLook>
  ),
};
