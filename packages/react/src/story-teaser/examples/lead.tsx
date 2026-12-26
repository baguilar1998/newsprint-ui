import { StoryTeaser } from "newsprint-ui";
import { tide } from "./art.ts";

export default function Lead() {
  return (
    <StoryTeaser
      variant="lead"
      block="orange"
      title={<a href="#tide">High tide</a>}
      picture={<img {...tide} alt="" />}
      summary="How four printers cut the sea into wood."
      details="Printmaking, by Ines Calloway"
    />
  );
}
