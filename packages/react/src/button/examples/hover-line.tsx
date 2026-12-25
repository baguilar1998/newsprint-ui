import { Button } from "newsprint-ui";

export default function HoverLine() {
  return (
    <>
      <Button variant="main" hover="line">
        Book a ticket
      </Button>
      <Button hover="line">See opening hours</Button>
    </>
  );
}
