import { ArticleHeader, StoryLabel } from "newsprint-ui";

export default function Label() {
  return (
    <ArticleHeader
      label={<StoryLabel block="pink">Textiles</StoryLabel>}
      title="Cut and fold"
    />
  );
}
