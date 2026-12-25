import type { Meta, StoryObj } from "@storybook/react-vite";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { TextLink } from "../text-link/index.ts";
import FiltersExample from "./examples/filters.tsx";
import TopicsExample from "./examples/topics.tsx";
import WordsExample from "./examples/words.tsx";
import { TagList } from "./index.ts";

const meta = {
  title: "Components/Tag list",
  component: TagList,
} satisfies Meta<typeof TagList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Topics: Story = { render: () => <TopicsExample /> };
export const Filters: Story = { render: () => <FiltersExample /> };

export const PlainWords: Story = { render: () => <WordsExample /> };

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <TagList aria-label="Topics">
        <TextLink href="#one">Japanese woodblock printing in the nineteenth century</TextLink>
        <TextLink href="#two">Donaudampfschifffahrtsgesellschaft</TextLink>
        <TextLink href="#three">Ink</TextLink>
      </TagList>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <TagList aria-label={place}>
          <TextLink href="#rest">Hokusai</TextLink>
          <TextLink href="#hover" className="is-hover">
            Hover
          </TextLink>
          <TextLink href="#focus" className="is-focus">
            Focus
          </TextLink>
          <TextLink href="#pressed" className="is-pressed">
            Pressed
          </TextLink>
          <span>Only a word</span>
        </TagList>
      )}
    </EveryLook>
  ),
};
