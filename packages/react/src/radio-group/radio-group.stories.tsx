import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import ErrorExample from "./examples/error.tsx";
import HintsExample from "./examples/hints.tsx";
import StartExample from "./examples/start.tsx";
import { Radio, RadioGroup } from "./index.ts";

const meta = {
  title: "Components/Radio group",
  component: RadioGroup,
  args: {
    label: "How often should we write?",
    children: (
      <>
        <Radio value="daily">Every morning</Radio>
        <Radio value="weekly">Once a week</Radio>
      </>
    ),
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const WithAStart: Story = { render: () => <StartExample /> };
export const WithHints: Story = { render: () => <HintsExample /> };
export const WithError: Story = { render: () => <ErrorExample /> };

export const InAnotherLanguage: Story = {
  args: {
    lang: "fr",
    label: "À quelle fréquence ?",
    required: true,
    requiredText: "Obligatoire",
    children: (
      <>
        <Radio value="daily">Chaque matin</Radio>
        <Radio value="weekly">Une fois par semaine</Radio>
      </>
    ),
  },
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <RadioGroup label="Which of these societies should your letter go to first?" required defaultValue="ship">
        <Radio value="ship" hint="They meet on the second Thursday of every month, in the old harbour office.">
          Donaudampfschifffahrtsgesellschaftskapitänsverein of the upper river
        </Radio>
        <Radio value="paper">The paper makers</Radio>
      </RadioGroup>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: { ...everyLook, pseudo: { ...everyLook.pseudo, hover: ".is-hover label", active: ".is-pressed label" } },
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-6)" }}>
          <Text size="base">{place}</Text>
          <RadioGroup
            label="How often should we write?"
            hint="You can stop at any time."
            required
            defaultValue="weekly"
          >
            <Radio value="daily">Not chosen</Radio>
            <Radio value="weekly">Chosen</Radio>
            <div className="is-hover">
              <Radio value="hover">Mouse over it</Radio>
            </div>
            <div className="is-pressed">
              <Radio value="pressed">Pressed</Radio>
            </div>
            <Radio value="focus" className="is-focus">
              Keyboard on it
            </Radio>
            <Radio value="monthly" disabled hint="From next year">
              Not available
            </Radio>
          </RadioGroup>
          <RadioGroup label="A group that is not available" disabled defaultValue="a">
            <Radio value="a">Chosen</Radio>
            <Radio value="b">Not chosen</Radio>
          </RadioGroup>
          <RadioGroup label="How should we sign your letter?" required error="Choose a name to print">
            <Radio value="full">My full name</Radio>
            <Radio value="initials">My initials</Radio>
          </RadioGroup>
        </div>
      )}
    </EveryLook>
  ),
};
