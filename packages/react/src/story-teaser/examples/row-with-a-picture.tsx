import { StoryTeaser } from "newsprint-ui";
import { jug } from "./art.ts";

export default function RowWithAPicture() {
  return (
    <StoryTeaser
      variant="row"
      title={<a href="#jug">A jug and one lime</a>}
      details="Painting, by Ruth Abara"
      picture={<img {...jug} alt="" />}
    />
  );
}
