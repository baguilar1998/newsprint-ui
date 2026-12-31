import { StoryGrid, StoryTeaser } from "newsprint-ui";

const stories = [
  ["The number under a print", "Marc Oyelaran"],
  ["Letters to the editor", "our readers"],
  ["In defence of footnotes", "Ruth Abara"],
  ["Seaweed, in blue", "Ines Calloway"],
];

export default function List() {
  return (
    <StoryGrid layout="list">
      {stories.map(([title, author]) => (
        <StoryTeaser
          key={title}
          variant="list"
          title={<a href="#story">{title}</a>}
          details={`By ${author}`}
        />
      ))}
    </StoryGrid>
  );
}
