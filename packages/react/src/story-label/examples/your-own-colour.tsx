import { StoryLabel, Text } from "newsprint-ui";

const css = `
  [data-np-block="ceramics"] {
    --np-color-block: #d9a78b;
  }
`;

export default function YourOwnColour() {
  return (
    <Text size="base">
      <style>{css}</style>
      <StoryLabel block="ceramics">Ceramics</StoryLabel>
    </Text>
  );
}
