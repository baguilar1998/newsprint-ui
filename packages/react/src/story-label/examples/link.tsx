import { StoryLabel, TextLink } from "newsprint-ui";

export default function LinkAlone() {
  return (
    <StoryLabel block="orange">
      <TextLink variant="standalone" href="#painting">
        Painting
      </TextLink>
    </StoryLabel>
  );
}
