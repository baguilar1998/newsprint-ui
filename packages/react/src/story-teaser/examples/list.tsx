import { StoryTeaser } from "newsprint-ui";

export default function List() {
  return (
    <StoryTeaser
      variant="list"
      title={
        <a href="#footnote">In defence of the footnote</a>
      }
      summary="Small words at the bottom do honest work."
      details="Books, by our readers"
    />
  );
}
