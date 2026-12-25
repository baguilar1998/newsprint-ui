import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import DisabledExample from "./examples/disabled.tsx";
import GroupExample from "./examples/group.tsx";
import HoverLineExample from "./examples/hover-line.tsx";
import LinkExample from "./examples/link.tsx";
import LoadingExample from "./examples/loading.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import SelectedExample from "./examples/selected.tsx";
import { Button, type ButtonProps } from "./index.ts";

const row: CSSProperties = { display: "flex", flexWrap: "wrap", gap: "var(--np-space-2)" };

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Save this story" },
  argTypes: {
    variant: { control: "inline-radio", options: ["quiet", "main"] },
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

function States({ block }: { block?: string }) {
  return (
    <div data-np-block={block} style={{ padding: "var(--np-space-6) var(--np-layout-margin)" }}>
      <table
        style={{ borderCollapse: "collapse", fontFamily: "var(--np-font-control)", fontSize: "var(--np-text-base)" }}
      >
        <thead>
          <tr>
            <th style={cell}>{block ? "On a block" : "On the page"}</th>
            <th style={cell}>Main</th>
            <th style={cell}>Quiet</th>
          </tr>
        </thead>
        <tbody>
          {states.map(({ name, props }) => (
            <tr key={name} style={{ borderTop: "1px solid var(--np-color-line)" }}>
              <th scope="row" style={{ ...cell, width: "7rem", fontWeight: 400 }}>
                {name}
              </th>
              <td style={cell}>
                <Button {...props} variant="main">
                  Save
                </Button>
              </td>
              <td style={cell}>
                <Button {...props}>Save</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const looks = [
  { theme: "default", scheme: "light", block: "blue" },
  { theme: "default", scheme: "dark", block: "blue" },
  { theme: "bevy", scheme: "light", block: "gin" },
  { theme: "bevy", scheme: "dark", block: "gin" },
];

export const EveryState: Story = {
  parameters: {
    layout: "fullscreen",
    pseudo: { hover: ".is-hover", focusVisible: ".is-focus", active: ".is-pressed" },
  },
  decorators: [],
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(24rem, 40%)), 1fr))",
        width: "100%",
      }}
    >
      {looks.map(({ theme, scheme, block }) => (
        <section key={theme + scheme} data-np-theme={theme} data-np-scheme={scheme}>
          <h2
            style={{
              margin: 0,
              padding: "var(--np-space-8) var(--np-layout-margin) 0",
              fontFamily: "var(--np-font-headline)",
              fontSize: "var(--np-text-heading)",
              letterSpacing: "var(--np-letter-spacing-heading)",
            }}
          >
            {theme === "default" ? "Newsprint" : "Bevy"}, {scheme}
          </h2>
          <States />
          <States block={block} />
        </section>
      ))}
    </div>
  ),
};
