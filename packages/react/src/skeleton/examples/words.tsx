import {
  Heading,
  Skeleton,
  SkeletonGroup,
  Text,
} from "newsprint-ui";

export default function Words() {
  return (
    <SkeletonGroup>
      <Heading level={3}>
        <Skeleton />
      </Heading>
      <Text style={{ marginTop: "var(--np-space-3)" }}>
        <Skeleton lines={3} />
      </Text>
    </SkeletonGroup>
  );
}
