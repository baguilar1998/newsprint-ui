import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import AloneExample from "./examples/alone.tsx";
import LinkToAPartExample from "./examples/link-to-a-part.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OneAtATimeExample from "./examples/one-at-a-time.tsx";
import OpenAtTheStartExample from "./examples/open-at-the-start.tsx";
import SeveralExample from "./examples/several.tsx";
import YourOwnStateExample from "./examples/your-own-state.tsx";
import { Accordion, AccordionItem } from "./index.ts";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  subcomponents: { AccordionItem },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Several: Story = { render: () => <SeveralExample /> };
export const OneAtATime: Story = { render: () => <OneAtATimeExample /> };
export const Alone: Story = { render: () => <AloneExample /> };
export const OpenAtTheStart: Story = { render: () => <OpenAtTheStartExample /> };
export const YourOwnState: Story = { render: () => <YourOwnStateExample /> };
export const LinkToAPart: Story = { render: () => <LinkToAPartExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <Accordion>
        <AccordionItem title="Who was the Donaudampfschifffahrtsgesellschaftskapitän in this photograph?" open>
          The Donaudampfschifffahrtsgesellschaftskapitänsverein kept a list of its members, and he is not on it.
        </AccordionItem>
        <AccordionItem title="What happened to the print after the exhibition closed in the spring?">
          It went back to the archive.
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const EveryState: Story = {
  parameters: {
    ...everyLook,
    pseudo: { hover: ".is-hover > summary", focusVisible: ".is-focus > summary", active: ".is-pressed > summary" },
  },
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          <Text size="base">{place}</Text>
          <Accordion>
            <AccordionItem title="Closed">Free on Sundays.</AccordionItem>
            <AccordionItem title="Open" open>
              Free on the first Sunday of <a href="#month">each month</a>.
            </AccordionItem>
            <AccordionItem title="Mouse over it" className="is-hover">
              Free on Sundays.
            </AccordionItem>
            <AccordionItem title="Mouse over it, open" className="is-hover" open>
              Free on Sundays.
            </AccordionItem>
            <AccordionItem title="Pressed" className="is-pressed">
              Free on Sundays.
            </AccordionItem>
            <AccordionItem title="Keyboard on it" className="is-focus">
              Free on Sundays.
            </AccordionItem>
            <AccordionItem title="Keyboard and mouse on it, open" className="is-hover is-focus" open>
              Free on Sundays.
            </AccordionItem>
          </Accordion>
        </div>
      )}
    </EveryLook>
  ),
};
