import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, type ButtonProps, buttonClass } from "./index.ts";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Save this story" },
  argTypes: {
    variant: { control: "inline-radio", options: ["quiet", "main"] },
    hover: { control: "inline-radio", options: ["underline", "line"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: "flex", flexWrap: "wrap", gap: "var(--np-space-2)" } as const;

export const Quiet: Story = {};

export const Main: Story = { args: { variant: "main", children: "Subscribe" } };

export const Group: Story = {
  render: () => (
    <div style={row}>
      <Button variant="main">Subscribe</Button>
      <Button>Give a subscription</Button>
    </div>
  ),
};

export const HoverLine: Story = {
  args: { hover: "line" },
  render: (args) => (
    <div style={row}>
      <Button {...args} variant="main">
        Subscribe
      </Button>
      <Button {...args}>Give a subscription</Button>
    </div>
  ),
};

function SaveToggle(props: ButtonProps) {
  const [saved, setSaved] = useState(false);
  return (
    <Button {...props} aria-pressed={saved} onClick={() => setSaved(!saved)}>
      Save
    </Button>
  );
}

export const Selected: Story = { render: () => <SaveToggle /> };

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Button variant="main" disabled>
        Subscribe
      </Button>
      <Button disabled>Give a subscription</Button>
    </div>
  ),
};

function Subscribe({ variant }: ButtonProps) {
  const [loading, setLoading] = useState(false);
  const start = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };
  return (
    <Button variant={variant} loading={loading} loadingText="Subscribing…" onClick={start}>
      Subscribe
    </Button>
  );
}

export const Loading: Story = {
  render: () => (
    <div style={row}>
      <Subscribe variant="main" />
      <Subscribe />
    </div>
  ),
};

export const LinkThatLooksLikeAButton: Story = {
  render: () => (
    <a className={buttonClass({ variant: "main" })} href="#visit">
      Plan your visit
    </a>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Button>Read the whole interview with the printmakers of the Sumida river</Button>
    </div>
  ),
};

export const OnABlock: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
      {["blue", "pink", "orange", "yellow"].map((category) => (
        <div key={category} data-np-block={category} style={{ ...row, padding: "var(--np-space-8)" }}>
          <Button variant="main">Subscribe</Button>
          <Button>Give a subscription</Button>
          <Button disabled>Sold out</Button>
        </div>
      ))}
    </div>
  ),
};
