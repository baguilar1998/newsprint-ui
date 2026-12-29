import { Card, TextLink } from "newsprint-ui";
import { portrait } from "./art.ts";

export default function Author() {
  return (
    <Card
      title="Ines Calloway"
      details="Writes about prints"
      picture={<img {...portrait} alt="" />}
      actions={
        <TextLink href="#ines" variant="standalone">
          All her stories
        </TextLink>
      }
    >
      She was a printer for ten years, and still has the ink
      under her nails.
    </Card>
  );
}
