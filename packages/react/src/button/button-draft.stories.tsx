import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CSSProperties, useState } from "react";
import { Button, type ButtonProps } from "./index.ts";

const meta = {
  title: "Drafts/Button",
  parameters: {
    layout: "fullscreen",
    pseudo: { hover: ".is-hover", focusVisible: ".is-focus", active: ".is-pressed" },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const states: { name: string; props: ButtonProps }[] = [
  { name: "At rest", props: {} },
  { name: "Hover", props: { className: "is-hover" } },
  { name: "Focus", props: { className: "is-focus" } },
  { name: "Pressed", props: { className: "is-pressed" } },
  { name: "Selected", props: { "aria-pressed": true } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Loading", props: { loading: true, loadingText: "Saving…" } },
];

const text: CSSProperties = { fontFamily: "var(--np-font-control)", fontSize: "var(--np-text-base)" };
const cell: CSSProperties = { padding: "var(--np-space-3) var(--np-space-3) var(--np-space-3) 0", textAlign: "left" };

function States({ block }: { block?: string }) {
  return (
    <div data-np-block={block} style={{ padding: "var(--np-space-6) var(--np-layout-margin)" }}>
      <table style={{ ...text, borderCollapse: "collapse" }}>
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
                {name === "Selected" ? (
                  "Quiet only"
                ) : (
                  <Button {...props} variant="main">
                    Save
                  </Button>
                )}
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

function Look({ theme, scheme, block }: { theme: string; scheme: string; block: string }) {
  return (
    <section data-np-theme={theme} data-np-scheme={scheme}>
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
  );
}

const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, max(24rem, 40%)), 1fr))",
};

export const EveryState: Story = {
  render: () => (
    <div style={grid}>
      <Look theme="default" scheme="light" block="blue" />
      <Look theme="default" scheme="dark" block="blue" />
      <Look theme="bevy" scheme="light" block="gin" />
      <Look theme="bevy" scheme="dark" block="gin" />
    </div>
  ),
};

const movingLine = `
  .draft-line { position: relative; }
  .draft-line[data-loading]::after { content: ""; position: absolute; inset: auto 0 0 0; height: 3px; background: linear-gradient(currentColor, currentColor) no-repeat 0 / 33% 100%; animation: draft-line 1.2s linear infinite; }
  @keyframes draft-line { from { background-position: -50% 0; } to { background-position: 150% 0; } }
  @media (prefers-reduced-motion: reduce) { .draft-line[data-loading]::after { animation: none; background-size: 100% 100%; } }
`;

function TryLoading({ className, variant }: ButtonProps) {
  const [loading, setLoading] = useState(false);
  const start = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 4000);
  };
  return (
    <Button className={className} variant={variant} loading={loading} loadingText="Saving…" onClick={start}>
      Save
    </Button>
  );
}

export const LoadingChoices: Story = {
  render: () => (
    <div style={{ ...text, display: "grid", gap: "var(--np-space-8)", padding: "var(--np-space-8)" }}>
      <style>{movingLine}</style>
      {[
        { name: "A. The words change. Nothing moves.", className: "" },
        { name: "B. The words change, and a line moves along the bottom.", className: "draft-line" },
      ].map(({ name, className }) => (
        <div key={name}>
          <p style={{ margin: "0 0 var(--np-space-3)" }}>{name}</p>
          <div style={{ display: "flex", gap: "var(--np-space-2)" }}>
            <TryLoading className={className} variant="main" />
            <TryLoading className={className} />
          </div>
        </div>
      ))}
    </div>
  ),
};

const runningLine = `
  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    .draft-running { overflow: clip; }
    .draft-running:hover::after { inline-size: 33%; transition: none; animation: draft-running 1.2s linear infinite; }
  }
  @keyframes draft-running { from { inset-inline-start: -33%; } to { inset-inline-start: 100%; } }
`;

const hoverChoices: { name: string; props: ButtonProps }[] = [
  { name: "Now: the words are underlined.", props: {} },
  { name: "1. The line draws across once, then stays.", props: { hover: "line" } },
  { name: "2. The line keeps running until you leave.", props: { hover: "line", className: "draft-running" } },
];

function HoverRows({ theme, scheme, block }: { theme: string; scheme: string; block?: string }) {
  return (
    <section data-np-theme={theme} data-np-scheme={scheme} data-np-block={block}>
      <div style={{ ...text, display: "grid", gap: "var(--np-space-6)", padding: "var(--np-space-8)" }}>
        <strong>
          {theme === "default" ? "Newsprint" : "Bevy"}, {block ? "on a block" : scheme}
        </strong>
        {hoverChoices.map(({ name, props }) => (
          <div key={name}>
            <p style={{ margin: "0 0 var(--np-space-3)" }}>{name}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--np-space-2)" }}>
              <Button {...props} variant="main">
                Subscribe
              </Button>
              <Button {...props}>Give a subscription</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export const HoverChoices: Story = {
  parameters: { pseudo: {} },
  render: () => (
    <div style={grid}>
      <style>{runningLine}</style>
      <HoverRows theme="default" scheme="light" />
      <HoverRows theme="default" scheme="dark" />
      <HoverRows theme="default" scheme="light" block="blue" />
      <HoverRows theme="bevy" scheme="light" />
    </div>
  ),
};
