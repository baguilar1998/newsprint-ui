import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArtworkLabel } from "../artwork-label/index.ts";
import { Button } from "../button/index.ts";
import { Heading } from "../heading/index.ts";
import { StoryGrid } from "../story-grid/index.ts";
import { StoryTeaser } from "../story-teaser/index.ts";
import { Text, type TextSize } from "../text/index.ts";
import ListExample from "./examples/list.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import PictureExample from "./examples/picture.tsx";
import StoriesExample from "./examples/stories.tsx";
import WordsExample from "./examples/words.tsx";
import { Skeleton, SkeletonGroup } from "./index.ts";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  args: { lines: 3 },
  argTypes: {
    lines: { control: { type: "number", min: 1, max: 12 } },
    width: { control: "number" },
    height: { control: "number" },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

const stack = { display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "var(--np-space-4)" } as const;
const sizes: TextSize[] = ["large", "reading", "base", "small"];

export const Plain: Story = {};
export const Words: Story = { render: () => <WordsExample /> };
export const Picture: Story = { render: () => <PictureExample /> };
export const List: Story = { render: () => <ListExample /> };
export const Stories: Story = { parameters: { layout: "fullscreen" }, render: () => <StoriesExample /> };
export const OnABlock: Story = { parameters: { layout: "fullscreen" }, render: () => <OnABlockExample /> };

export const Lead: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <SkeletonGroup>
      <StoryTeaser
        variant="lead"
        block="orange"
        picture={<Skeleton width={1600} height={1075} />}
        title={<Skeleton lines={3} />}
        summary={<Skeleton lines={3} />}
        details={<Skeleton />}
      />
    </SkeletonGroup>
  ),
};

export const Artwork: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <SkeletonGroup>
      <ArtworkLabel
        picture={<Skeleton width={1085} height={1490} />}
        title={<Skeleton lines={2} />}
        artist={<Skeleton />}
      >
        <Skeleton lines={6} />
      </ArtworkLabel>
    </SkeletonGroup>
  ),
};

function Loads({ seconds }: { seconds: number }) {
  const [round, setRound] = useState(0);
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(round), seconds * 1000);
    return () => clearTimeout(timer);
  }, [round, seconds]);
  return (
    <div style={stack}>
      <Button onClick={() => setRound(round + 1)} style={{ justifySelf: "start" }}>
        Load in {seconds} seconds
      </Button>
      {round > loaded ? (
        <ListExample />
      ) : (
        <StoryGrid layout="list">
          <StoryTeaser variant="list" title={<a href="#weather">Paper Weather</a>} details="Until 28 February" />
          <StoryTeaser variant="list" title={<a href="#frame">Off the Frame</a>} details="Until 7 March" />
          <StoryTeaser variant="list" title={<a href="#looms">Slow Looms</a>} details="From 16 January" />
        </StoryGrid>
      )}
    </div>
  );
}

export const LongWait: Story = { render: () => <Loads seconds={3} /> };
export const ShortWait: Story = { render: () => <Loads seconds={0.2} /> };

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <>
          <Text size="base">{place}</Text>
          <SkeletonGroup style={{ marginTop: "var(--np-space-4)" }}>
            <div style={stack}>
              <Heading size="lead">
                <Skeleton lines={2} />
              </Heading>
              <Heading>
                <Skeleton />
              </Heading>
              {sizes.map((size) => (
                <Text key={size} size={size}>
                  <Skeleton lines={2} />
                </Text>
              ))}
              <Skeleton width={320} height={200} />
            </div>
          </SkeletonGroup>
        </>
      )}
    </EveryLook>
  ),
};
