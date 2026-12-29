import { Button, Card, StoryGrid } from "newsprint-ui";

const tickets = [
  {
    name: "Student",
    price: "£12 a year",
    text: "For anyone who studies.",
  },
  {
    name: "Friend",
    price: "£48 a year",
    text: "Every show for free, for you and one guest. You also see each new show a day early.",
  },
  {
    name: "Patron",
    price: "£300 a year",
    text: "All of that, and dinner with a curator.",
  },
];

export default function Row() {
  return (
    <StoryGrid layout="list" aria-label="Memberships">
      {tickets.map(({ name, price, text }) => (
        <Card
          key={name}
          title={name}
          details={price}
          actions={
            <Button aria-label={`Join as ${name}`}>
              Join
            </Button>
          }
        >
          {text}
        </Card>
      ))}
    </StoryGrid>
  );
}
