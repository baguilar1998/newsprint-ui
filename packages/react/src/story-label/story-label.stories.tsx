import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import BasicExample from "./examples/basic.tsx";
import EveryColourExample from "./examples/every-colour.tsx";
import InALineExample from "./examples/in-a-line.tsx";
import LinkExample from "./examples/link.tsx";
import NoColourExample from "./examples/no-colour.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import YourOwnColourExample from "./examples/your-own-colour.tsx";
import { StoryLabel } from "./index.ts";

const meta = {
  title: "Components/Story label",
  component: StoryLabel,
  args: { children: "Printmaking", block: "blue" },
} satisfies Meta<typeof StoryLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <BasicExample /> };
export const NoColour: Story = { render: () => <NoColourExample /> };
export const Link: Story = { render: () => <LinkExample /> };
export const InALine: Story = { render: () => <InALineExample /> };
export const EveryColour: Story = { render: () => <EveryColourExample /> };
export const YourOwnColour: Story = { render: () => <YourOwnColourExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--np-space-4)", width: "min(18rem, 100%)" }}>
      <Text size="base">
        <StoryLabel block="green">Buchdruckerkunstgeschichtswissenschaften</StoryLabel>, by Hanna Lindqvist
      </Text>
      <Text size="base">
        By Hanna Lindqvist and Ines Calloway, <StoryLabel block="blue">Printmaking and paper from Japan</StoryLabel>
      </Text>
      <div>
        <StoryLabel block="orange">
          <TextLink variant="standalone" href="#painting">
            Painting, drawing and everything between the two
          </TextLink>
        </StoryLabel>
      </div>
    </div>
  ),
};

const spirits = ["brandy", "gin", "liqueur", "mezcal", "rum", "tequila", "vermouth", "vodka", "whiskey", "zero-proof"];

export const BevySpirits: Story = {
  render: () => (
    <div data-np-theme="bevy" style={{ columns: 2 }}>
      {spirits.map((spirit) => (
        <Text key={spirit} size="base">
          <StoryLabel block={spirit}>{spirit.charAt(0).toUpperCase() + spirit.slice(1).replace("-", " ")}</StoryLabel>
        </Text>
      ))}
    </div>
  ),
};

const states = [
  { name: "At rest", state: "" },
  { name: "Hover", state: "is-hover" },
  { name: "Focus", state: "is-focus" },
  { name: "Focus and hover", state: "is-focus is-hover" },
  { name: "Pressed", state: "is-pressed" },
];

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
          <Text size="base">
            {place}: <StoryLabel block="gin">Gin</StoryLabel>, <StoryLabel block="orange">Painting</StoryLabel>,{" "}
            <StoryLabel>Letters</StoryLabel>
          </Text>
          <Text size="small" tone="soft">
            <StoryLabel block="pink">Textiles</StoryLabel>, by Tomas Adeyemi
          </Text>
          {states.map(({ name, state }) => (
            <Text key={name} size="base">
              <StoryLabel block="amber">
                <a className={state} href="#whiskey">
                  {name}
                </a>
              </StoryLabel>
              , by Mira Castellano
            </Text>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0 var(--np-space-6)" }}>
            {states.map(({ name, state }) => (
              <StoryLabel key={name} block="teal">
                <TextLink variant="standalone" className={state} href="#gin">
                  {name}
                </TextLink>
              </StoryLabel>
            ))}
          </div>
        </div>
      )}
    </EveryLook>
  ),
};
