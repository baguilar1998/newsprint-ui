import { Card } from "newsprint-ui";

export default function Book() {
  return (
    <Card
      title={<a href="#book">The number under a print</a>}
      details="Ruth Abara, £24"
      style={{ width: 230 }}
    >
      How to read an edition, in 96 pages.
    </Card>
  );
}
