import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { CloseIcon, ShareIcon } from "../icons/index.ts";
import DisabledExample from "./examples/disabled.tsx";
import MainExample from "./examples/main.tsx";
import NoFillExample from "./examples/no-fill.tsx";
import SelectedExample from "./examples/selected.tsx";
import ShareExample from "./examples/share.tsx";
import YourOwnIconExample from "./examples/your-own-icon.tsx";
import { IconButton, type IconButtonProps } from "./index.ts";

const meta = {
  title: "Components/Icon button",
  component: IconButton,
  args: { label: "Share this story", children: <ShareIcon /> },
  argTypes: {
    variant: { control: "inline-radio", options: ["quiet", "main", "text"] },
    children: { control: false },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Quiet: Story = { render: () => <ShareExample /> };
export const Main: Story = { render: () => <MainExample /> };
export const NoFill: Story = { render: () => <NoFillExample /> };
export const Selected: Story = { render: () => <SelectedExample /> };
export const Disabled: Story = { render: () => <DisabledExample /> };
export const YourOwnIcon: Story = { render: () => <YourOwnIconExample /> };

const states: { name: string; props: Partial<IconButtonProps> }[] = [
  { name: "At rest", props: {} },
  { name: "Hover", props: { className: "is-hover" } },
  { name: "Focus", props: { className: "is-focus" } },
  { name: "Pressed", props: { className: "is-pressed" } },
  { name: "Selected", props: { "aria-pressed": true } },
  { name: "Disabled", props: { disabled: true } },
];

const cell: CSSProperties = { padding: "var(--np-space-3) var(--np-space-4) var(--np-space-3) 0", textAlign: "left" };

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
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
                    <IconButton {...props} variant={variant} label="Close">
                      <CloseIcon />
                    </IconButton>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </EveryLook>
  ),
};
