import {
  ArticleHeader,
  Skeleton,
  SkeletonGroup,
} from "newsprint-ui";

export default function OnABlock() {
  return (
    <SkeletonGroup loadingText="Loading the story…">
      <ArticleHeader
        block="blue"
        title={<Skeleton lines={2} />}
        summary={<Skeleton lines={2} />}
      />
    </SkeletonGroup>
  );
}
