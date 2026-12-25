import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { TextLink } from "../text-link/index.ts";
import LinkExample from "./examples/link.tsx";
import SizeExample from "./examples/size.tsx";
import SizesExample from "./examples/sizes.tsx";
import { Heading, type HeadingSize } from "./index.ts";

const sizes: HeadingSize[] = ["title", "display", "lead", "heading", "large"];

const meta = {
  title: "Components/Heading",
  component: Heading,
  args: { children: "After the wave" },
  argTypes: {
    level: { control: "inline-radio", options: [1, 2, 3, 4, 5, 6] },
    size: { control: "inline-radio", options: sizes },
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack = { display: "grid", gap: "var(--np-space-6)" } as const;

export const Plain: Story = {};
export const Levels: Story = {
  render: () => (
    <div style={stack}>
      <SizesExample />
    </div>
  ),
};
export const ADifferentSize: Story = { render: () => <SizeExample /> };
export const HeadlineLink: Story = { render: () => <LinkExample /> };

export const EverySize: Story = {
  render: () => (
    <div style={stack}>
      {sizes.map((size) => (
        <Heading key={size} size={size}>
          The blue that came from Berlin
        </Heading>
      ))}
    </div>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <Heading level={1}>Donaudampfschifffahrtsgesellschaft and other very long names</Heading>
      <Heading level={2} size="large">
        <a href="#story">What the number under a print really tells you, and what it never will</a>
      </Heading>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={stack}>
          <Heading size="title">Apples</Heading>
          <Heading size="display">Apples, and nothing else</Heading>
          <Heading size="lead">Rosa Bonheur goes to market</Heading>
          <Heading size="heading">{place}</Heading>
          <Heading size="large">A crooked stair in Chartres</Heading>
          {["At rest", "is-hover", "is-focus", "is-pressed"].map((state) => (
            <Heading key={state} level={3}>
              <a className={state} href="#story">
                Headline link{state === "At rest" ? "" : `, ${state.replace("is-", "")}`}
              </a>
            </Heading>
          ))}
          <Heading level={3}>
            With a <TextLink href="#link">link</TextLink> inside
          </Heading>
        </div>
      )}
    </EveryLook>
  ),
};
