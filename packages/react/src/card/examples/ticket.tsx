import { Button, Card } from "newsprint-ui";

export default function Ticket() {
  return (
    <Card
      title="Friend of the museum"
      details="£48 a year"
      actions={<Button variant="main">Join</Button>}
      style={{ width: 230 }}
    >
      Every show for free, for you and one guest.
    </Card>
  );
}
