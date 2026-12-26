import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import DisabledExample from "./examples/disabled.tsx";
import ManyTabsExample from "./examples/many-tabs.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OnlyTheChosenPanelExample from "./examples/only-the-chosen-panel.tsx";
import StartExample from "./examples/start.tsx";
import YourOwnStateExample from "./examples/your-own-state.tsx";
import { Tab, TabList, TabPanel, Tabs } from "./index.ts";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = { render: () => <StartExample /> };
export const YourOwnState: Story = { render: () => <YourOwnStateExample /> };
export const ManyTabs: Story = {
  render: () => (
    <div style={{ maxWidth: 358 }}>
      <ManyTabsExample />
    </div>
  ),
};
export const OnlyTheChosenPanel: Story = { render: () => <OnlyTheChosenPanelExample /> };
export const Disabled: Story = { render: () => <DisabledExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };

export const ALinkToAClosedPanel: Story = {
  render: () => (
    <>
      <Text>
        One of the <TextLink href="#interview-with-ana">interviews</TextLink> is about water.
      </Text>
      <Tabs defaultValue="works" style={{ marginBlockStart: "var(--np-space-6)" }}>
        <TabList label="Ana Ferreira">
          <Tab value="works">Works</Tab>
          <Tab value="press">Press</Tab>
        </TabList>
        <TabPanel value="works">Forty prints, most of them about harbours.</TabPanel>
        <TabPanel value="press">
          <Text id="interview-with-ana">“Water never holds still, so I cut it from memory.”</Text>
        </TabPanel>
      </Tabs>
    </>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <Tabs defaultValue="club">
        <TabList label="Societies">
          <Tab value="paper">Paper</Tab>
          <Tab value="club">Donaudampfschifffahrtsgesellschaftskapitänsverein of the upper river</Tab>
          <Tab value="ink">Ink</Tab>
        </TabList>
        <TabPanel value="paper">The paper makers.</TabPanel>
        <TabPanel value="club">
          The Donaudampfschifffahrtsgesellschaftskapitänsverein meets in the harbour office.
        </TabPanel>
        <TabPanel value="ink">The ink makers.</TabPanel>
      </Tabs>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl" lang="ar">
      <Tabs defaultValue="works">
        <TabList label="آنا فيريرا">
          <Tab value="works">الأعمال</Tab>
          <Tab value="shows">المعارض</Tab>
          <Tab value="life">السيرة</Tab>
        </TabList>
        <TabPanel value="works">أربعون مطبوعة عن الماء.</TabPanel>
        <TabPanel value="shows">معرضان هذا العام.</TabPanel>
        <TabPanel value="life">ولدت في بورتو.</TabPanel>
      </Tabs>
    </div>
  ),
};

const states = [
  { value: "chosen", words: "Chosen" },
  { value: "rest", words: "Not chosen" },
  { value: "hover", words: "Mouse over it", className: "is-hover" },
  { value: "pressed", words: "Pressed", className: "is-pressed" },
  { value: "focus", words: "Keyboard on it", className: "is-focus" },
  { value: "disabled", words: "Not available", disabled: true },
];

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          <Text size="base">{place}</Text>
          <Tabs defaultValue="chosen">
            <TabList label="Every state">
              {states.map(({ words, ...tab }) => (
                <Tab key={tab.value} {...tab}>
                  {words}
                </Tab>
              ))}
            </TabList>
            <TabPanel value="chosen">The words of the chosen tab.</TabPanel>
          </Tabs>
          <Tabs defaultValue="hover">
            <TabList label="Chosen, with the mouse or the keyboard on it">
              <Tab value="hover" className="is-hover is-focus">
                Chosen, with mouse and keyboard
              </Tab>
              <Tab value="other">Not chosen</Tab>
            </TabList>
            <TabPanel value="hover" className="is-focus">
              A panel with the keyboard on it.
            </TabPanel>
          </Tabs>
        </div>
      )}
    </EveryLook>
  ),
};
