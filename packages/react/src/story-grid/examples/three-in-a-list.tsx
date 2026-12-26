import { Heading, StoryGrid, Text } from "newsprint-ui";

const shows = [
  ["Paper Weather", "Bristol, until 28 February"],
  ["Off the Frame", "Chicago, until 7 March"],
  ["Slow Looms", "Norrköping, from 16 January"],
];

export default function ThreeInAList() {
  return (
    <StoryGrid layout="list">
      {shows.map(([title, place]) => (
        <div key={title}>
          <Heading level={3} size="large">
            <a href="#show">{title}</a>
          </Heading>
          <Text
            size="base"
            tone="soft"
            style={{ marginTop: "var(--np-space-1)" }}
          >
            {place}
          </Text>
        </div>
      ))}
    </StoryGrid>
  );
}
