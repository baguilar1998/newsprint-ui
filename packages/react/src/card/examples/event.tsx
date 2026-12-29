import { Button, Card } from "newsprint-ui";
import { tide } from "./art.ts";

export default function Event() {
  return (
    <Card
      title="Print a wave"
      details="Saturday 17 January, 14:00"
      picture={<img {...tide} alt="" />}
      actions={<Button>Book a place</Button>}
      style={{ width: 230 }}
    />
  );
}
