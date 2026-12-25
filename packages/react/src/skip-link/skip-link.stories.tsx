import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Text } from "../text/index.ts";
import { TextLink } from "../text-link/index.ts";
import WordsExample from "./examples/words.tsx";
import { SkipLink } from "./index.ts";

const meta = { title: "Components/Skip link", component: SkipLink } satisfies Meta<typeof SkipLink>;

export default meta;
type Story = StoryObj<typeof meta>;

const withFocus = { pseudo: { focus: ".np-skip-link" } };

export const PressTabToSeeIt: Story = {
  render: () => (
    <>
      <SkipLink />
      <nav aria-label="Main">
        <TextLink variant="standalone" href="#stories">
          Stories
        </TextLink>
      </nav>
      <main id="content" tabIndex={-1}>
        <Text>The story starts here.</Text>
      </main>
    </>
  ),
};

export const YourWords: Story = {
  parameters: withFocus,
  render: () => (
    <div style={{ paddingBlockStart: "var(--np-space-16)" }}>
      <WordsExample />
    </div>
  ),
};

export const LongWords: Story = {
  parameters: withFocus,
  render: () => (
    <main id="content" tabIndex={-1} style={{ paddingBlockStart: "var(--np-space-24)" }}>
      <SkipLink>Skip the menu, the search box and the ten categories, and go to the story</SkipLink>
    </main>
  ),
};

export const EveryState: Story = {
  parameters: { ...everyLook, ...withFocus },
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-4)", justifyItems: "start" }}>
          <Text size="base">{place}, with focus</Text>
          <SkipLink href="#storybook-root" style={{ position: "static" }} />
        </div>
      )}
    </EveryLook>
  ),
};
