import { TagList, TextLink } from "newsprint-ui";

export default function Topics() {
  return (
    <TagList aria-label="Topics">
      <TextLink href="#hokusai">Hokusai</TextLink>
      <TextLink href="#woodblock">
        Woodblock prints
      </TextLink>
      <TextLink href="#pigments">Pigments</TextLink>
      <TextLink href="#japan">Japan</TextLink>
    </TagList>
  );
}
