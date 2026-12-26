import { StoryLabel, Text } from "newsprint-ui";

const categories = {
  Printmaking: "blue",
  Textiles: "pink",
  Painting: "orange",
  Photography: "stone",
  Books: "green",
  Opinion: "yellow",
  Tequila: "lime",
  Mezcal: "sand",
  Whiskey: "amber",
  Gin: "teal",
};

export default function EveryColour() {
  return (
    <div style={{ columns: 2 }}>
      {Object.entries(categories).map(([name, block]) => (
        <Text key={name} size="base">
          <StoryLabel block={block}>{name}</StoryLabel>
        </Text>
      ))}
    </div>
  );
}
