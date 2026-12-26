import { StoryTeaser } from "newsprint-ui";
import { jug } from "./art.ts";

export default function Opinion() {
  return (
    <StoryTeaser
      variant="opinion"
      block="yellow"
      title={<a href="#small">Paint it small</a>}
      picture={<img {...jug} alt="" />}
      summary="Two hands are enough."
      details="Opinion, by Ruth Abara"
    />
  );
}
