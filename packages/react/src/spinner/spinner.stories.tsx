import type { Meta, StoryObj } from "@storybook/react-vite";
import { type CSSProperties, useEffect, useState } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Button } from "../button/index.ts";
import { Text } from "../text/index.ts";
import CategoryExample from "./examples/category.tsx";
import LineExample from "./examples/line.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import PictureExample from "./examples/picture.tsx";
import PrintExample from "./examples/print.tsx";
import { Spinner } from "./index.ts";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  args: { loadingText: "Loading…" },
  argTypes: { variant: { control: "inline-radio", options: ["shapes", "print"] } },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack = { display: "grid", justifyItems: "start", gap: "var(--np-space-4)" } as const;
const large = { "--np-spinner-size": "6rem" } as CSSProperties;

export const Plain: Story = {};
export const Line: Story = { render: () => <LineExample /> };
export const Print: Story = { render: () => <PrintExample /> };
export const Category: Story = { render: () => <CategoryExample /> };
export const Picture: Story = { render: () => <PictureExample /> };
export const OnABlock: Story = { parameters: { layout: "fullscreen" }, render: () => <OnABlockExample /> };
export const LargeShapes: Story = { args: { style: large } };

export const LongWords: Story = {
  render: () => (
    <div style={{ width: "12rem" }}>
      <Spinner loadingText="Ausstellungseröffnungseinladungskarten werden gesucht…" />
    </div>
  ),
};

function Waits({ seconds }: { seconds: number }) {
  const [round, setRound] = useState(0);
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(round), seconds * 1000);
    return () => clearTimeout(timer);
  }, [round, seconds]);
  return (
    <div style={stack}>
      <Button onClick={() => setRound(round + 1)}>Search for {seconds} seconds</Button>
      {round > loaded ? <LineExample /> : <Text size="base">{round ? "Three prints found." : "No search yet."}</Text>}
    </div>
  );
}

export const LongWait: Story = { render: () => <Waits seconds={6} /> };
export const ShortWait: Story = { render: () => <Waits seconds={0.2} /> };

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={stack}>
          <Text size="base">{place}</Text>
          <Text size="small">
            <Spinner loadingText="Small text" />
          </Text>
          <Text>
            <Spinner loadingText="Reading text" />
          </Text>
          <Spinner loadingText="As large as a heading" style={{ fontSize: "var(--np-text-heading)" }} />
          <Spinner hideText />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--np-space-6)" }}>
            <Spinner style={large} hideText />
            <Spinner variant="print" loadingText="Preparing…" />
            <Spinner variant="print" block="pink" loadingText="With pink" />
          </div>
        </div>
      )}
    </EveryLook>
  ),
};
