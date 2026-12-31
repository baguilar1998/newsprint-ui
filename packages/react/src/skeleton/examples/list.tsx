import {
  Skeleton,
  SkeletonGroup,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";

const rows = ["first", "second", "third"];

export default function List() {
  return (
    <SkeletonGroup loadingText="Loading shows…">
      <StoryGrid layout="list">
        {rows.map((row) => (
          <StoryTeaser
            key={row}
            variant="list"
            title={<Skeleton />}
            details={<Skeleton />}
          />
        ))}
      </StoryGrid>
    </SkeletonGroup>
  );
}
