import docs from "docs-of:skeleton";
import { Button, Heading, Skeleton, SkeletonGroup, StoryTeaser, Text } from "newsprint-ui";
import { useState } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="820" height="10" />
        <path d="M820 0h380v230H820z" data-np-block="pink" />
        <circle cx="1010" cy="115" r="72" />
        <path d="M480 50h290v36H480zM480 114h290v36H480zM480 178h174v36H480z" data-np-block="teal" />
      </>
    ),
  },
  words: {
    stacked: true,
    shapes: (
      <>
        <path d="M40 0h320v44H40z" />
        <path d="M40 70h320v24H40zM40 112h320v24H40zM40 154h190v24H40z" data-np-block="yellow" />
      </>
    ),
  },
  picture: {
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="green" />
        <circle cx="300" cy="62" r="40" className="paper" />
        <path d="M0 210L130 40l130 170z" />
      </>
    ),
  },
  stories: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="-420" width="1240" height="5" />
        <rect x="560" y="5" width="50" height="40" data-np-block="orange" />
        <rect x="625" y="5" width="90" height="40" data-np-block="blue" />
        <rect x="730" y="5" width="50" height="40" />
      </>
    ),
  },
  list: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <path d="M560 6h240v10H560z" />
        <path d="M560 22h240v10H560z" data-np-block="pink" />
        <path d="M560 38h150v10H560z" data-np-block="amber" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    wide: "full",
    edge: true,
    shapes: (
      <>
        <circle cx="640" cy="24" r="20" data-np-block="yellow" />
        <circle cx="700" cy="24" r="20" />
        <circle cx="760" cy="24" r="20" data-np-block="blue" />
      </>
    ),
  },
};

function LargeSkeleton() {
  const [loading, setLoading] = useState(true);
  const show = (
    <StoryTeaser
      variant="list"
      title={loading ? <Skeleton /> : <a href="#options">Paper Weather</a>}
      details={loading ? <Skeleton /> : "Until 28 February"}
    />
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "var(--np-space-4)" }}>
      <Button style={{ justifySelf: "start" }} onClick={() => setLoading(!loading)}>
        {loading ? "Load the show" : "Take it down"}
      </Button>
      {loading ? <SkeletonGroup loadingText="A show, not loaded yet">{show}</SkeletonGroup> : show}
    </div>
  );
}

const sample = (
  <SkeletonGroup loadingText="" style={{ width: "14rem", maxWidth: "90%", marginInline: "auto" }}>
    <Skeleton width={320} height={200} />
    <Heading level={3} style={{ marginTop: "var(--np-space-4)" }}>
      <Skeleton />
    </Heading>
    <Text size="base">
      <Skeleton lines={2} />
    </Text>
  </SkeletonGroup>
);

export default function SkeletonPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeSkeleton }} />;
}
