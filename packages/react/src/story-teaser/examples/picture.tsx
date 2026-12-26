import { StoryLabel, StoryTeaser } from "newsprint-ui";
import { loom } from "./art.ts";

export default function Picture() {
  return (
    <StoryTeaser
      title={<a href="#loom">Slow looms</a>}
      picture={<img {...loom} alt="" />}
      details={
        <>
          <StoryLabel block="pink">Textiles</StoryLabel>, by
          Tomas Adeyemi
        </>
      }
      style={{ width: 170 }}
    />
  );
}
