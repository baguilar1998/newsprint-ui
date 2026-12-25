import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { FieldGroup } from "../field/index.ts";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import ErrorExample from "./examples/error.tsx";
import GroupExample from "./examples/group.tsx";
import HintExample from "./examples/hint.tsx";
import OneExample from "./examples/one.tsx";
import { Checkbox } from "./index.ts";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { children: "Send me the Sunday letter" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {};
export const One: Story = { render: () => <OneExample /> };
export const WithHint: Story = { render: () => <HintExample /> };
export const WithError: Story = { render: () => <ErrorExample /> };
export const SeveralInAGroup: Story = { render: () => <GroupExample /> };

export const InAnotherLanguage: Story = {
  render: () => (
    <Checkbox lang="fr" required requiredText="Obligatoire">
      J’accepte les règles de la maison
    </Checkbox>
  ),
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <Checkbox required hint="A long hint that needs more than one line to say all it has to say.">
        I have read the rules of the Donaudampfschifffahrtsgesellschaftskapitänsverein, and I agree that my letter may
        be cut
      </Checkbox>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: { ...everyLook, pseudo: { ...everyLook.pseudo, hover: ".is-hover label", active: ".is-pressed label" } },
  render: () => (
    <EveryLook>
      {(place) => (
        <>
          <Text size="base">{place}</Text>
          <Checkbox>Not chosen</Checkbox>
          <Checkbox defaultChecked>Chosen</Checkbox>
          <div className="is-hover">
            <Checkbox>Mouse over it</Checkbox>
          </div>
          <div className="is-pressed">
            <Checkbox>Pressed</Checkbox>
            <Checkbox defaultChecked>Pressed, chosen</Checkbox>
          </div>
          <Checkbox className="is-focus">Keyboard on it</Checkbox>
          <Checkbox className="is-focus" defaultChecked>
            Keyboard on it, chosen
          </Checkbox>
          <Checkbox disabled>Not available</Checkbox>
          <Checkbox disabled defaultChecked>
            Not available, chosen
          </Checkbox>
          <Checkbox required hint="They fit on one page.">
            I agree to the <TextLink href="#rules">house rules</TextLink>
          </Checkbox>
          <Checkbox required error="Agree to the house rules to comment">
            I agree to the <TextLink href="#rules">house rules</TextLink>
          </Checkbox>
          <FieldGroup label="Topics" error="Choose at least one topic" style={{ marginTop: "var(--np-space-6)" }}>
            <Checkbox>Painting</Checkbox>
            <Checkbox>Books</Checkbox>
          </FieldGroup>
        </>
      )}
    </EveryLook>
  ),
};
