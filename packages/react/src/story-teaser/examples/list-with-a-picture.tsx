import { StoryTeaser } from "newsprint-ui";
import { jug } from "./art.ts";

export default function ListWithAPicture() {
  return (
    <StoryTeaser
      variant="list"
      title={<a href="#jug">A jug and one lime</a>}
      details="Painting, by Ruth Abara"
      picture={<img {...jug} alt="" />}
    />
  );
}
