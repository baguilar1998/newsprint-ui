import {
  PageSection,
  Skeleton,
  SkeletonGroup,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";

const shapes = [
  { width: 900, height: 1000 },
  { width: 1500, height: 1000 },
  { width: 700, height: 1000 },
];

export default function Stories() {
  return (
    <PageSection title="New stories" layout="above">
      <SkeletonGroup loadingText="Loading new stories…">
        <StoryGrid>
          {shapes.map((shape) => (
            <StoryTeaser
              key={shape.width}
              picture={<Skeleton {...shape} />}
              title={<Skeleton lines={2} />}
              details={<Skeleton />}
            />
          ))}
        </StoryGrid>
      </SkeletonGroup>
    </PageSection>
  );
}
