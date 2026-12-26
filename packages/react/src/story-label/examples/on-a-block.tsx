import { Heading, StoryLabel, Text } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="yellow"
      style={{ display: "grid", gap: 8, padding: 32 }}
    >
      <Heading level={3} size="large">
        Stop apologising for the small painting
      </Heading>
      <Text size="base">
        <StoryLabel block="yellow">Opinion</StoryLabel>, by
        Ruth Abara
      </Text>
    </div>
  );
}
