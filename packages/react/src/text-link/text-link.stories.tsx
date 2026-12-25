import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import InTextExample from "./examples/in-text.tsx";
import LinkClassExample from "./examples/link-class.tsx";
import NewTabExample from "./examples/new-tab.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import StandaloneExample from "./examples/standalone.tsx";
import { TextLink } from "./index.ts";

const meta = {
  title: "Components/Text link",
  component: TextLink,
  args: { children: "Prussian blue", href: "#pigment" },
  argTypes: { variant: { control: "inline-radio", options: ["inline", "standalone"] } },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InText: Story = { render: () => <InTextExample /> };
export const Standalone: Story = { render: () => <StandaloneExample /> };
export const NewTab: Story = { render: () => <NewTabExample /> };
export const AnyLink: Story = { render: () => <LinkClassExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-4)" }}>
          <Text size="base">{place}</Text>
          <Text>
            Links in a sentence: <TextLink href="#rest">at rest</TextLink>,{" "}
            <TextLink className="is-hover" href="#hover">
              hover
            </TextLink>
            ,{" "}
            <TextLink className="is-focus" href="#focus">
              focus
            </TextLink>
            , and{" "}
            <TextLink className="is-pressed" href="#pressed">
              pressed
            </TextLink>
            .
          </Text>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0 var(--np-space-6)" }}>
            {["", "is-hover", "is-focus", "is-pressed"].map((state) => (
              <TextLink key={state} variant="standalone" className={state} href="#shows">
                See all shows
              </TextLink>
            ))}
          </div>
        </div>
      )}
    </EveryLook>
  ),
};
