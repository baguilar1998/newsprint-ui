import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import CaptionExample from "./examples/caption.tsx";
import SizesExample from "./examples/sizes.tsx";
import SoftExample from "./examples/soft.tsx";
import { Text, type TextSize } from "./index.ts";

const sizes: TextSize[] = ["large", "reading", "base", "small"];
const words =
  "The pigment was first made by accident in Berlin, by a colour maker who was trying to produce a red. It was stronger than indigo, and far cheaper than the blue ground from lapis lazuli.";

const meta = {
  title: "Components/Text",
  component: Text,
  args: { children: words },
  argTypes: {
    size: { control: "inline-radio", options: sizes },
    tone: { control: "inline-radio", options: ["ink", "soft"] },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack = { display: "grid", gap: "var(--np-space-4)" } as const;

export const Plain: Story = {};
export const Soft: Story = { render: () => <SoftExample /> };
export const OnAnotherElement: Story = { render: () => <CaptionExample /> };
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      <SizesExample />
    </div>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 200 }}>
      <Text size="large">Donaudampfschifffahrtsgesellschaft is one word.</Text>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={stack}>
          <Text size="base">{place}</Text>
          {sizes.map((size) => (
            <div key={size}>
              <Text size={size}>{words}</Text>
              <Text size={size} tone="soft">
                Soft, {size}
              </Text>
            </div>
          ))}
        </div>
      )}
    </EveryLook>
  ),
};
