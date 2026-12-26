import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import AboveExample from "./examples/above.tsx";
import BesideExample from "./examples/beside.tsx";
import LevelExample from "./examples/level.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import { PageSection } from "./index.ts";

const meta = {
  title: "Components/Page section",
  component: PageSection,
  parameters: { layout: "fullscreen" },
  args: { title: "Shows", children: <Text>Three shows this winter, in Bristol, Chicago and Norrköping.</Text> },
} satisfies Meta<typeof PageSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Beside: Story = { render: () => <BesideExample /> };
export const Above: Story = { render: () => <AboveExample /> };
export const Level: Story = { render: () => <LevelExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const LongWords: Story = {
  args: {
    title: "Donaudampfschifffahrtsgesellschaft and everything that came after it",
    children: <Text>Donaudampfschifffahrtsgesellschaftskapitänsmütze, seen from the quay.</Text>,
  },
};

export const EveryState: Story = {
  parameters: everyLook,
  render: ({ children }) => (
    <EveryLook>
      {(place) => (
        <>
          <PageSection title={place}>{children}</PageSection>
          <PageSection title="Above" layout="above">
            <div style={{ paddingInline: "var(--np-layout-margin)" }}>{children}</div>
          </PageSection>
        </>
      )}
    </EveryLook>
  ),
};
