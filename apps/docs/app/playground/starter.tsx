import { Button, StoryTeaser } from "newsprint-ui";
import { useState } from "react";

// Change yellow to pink, teal or lime.
// Or type < to add another component.
export default function Playground() {
  const [saved, setSaved] = useState(false);
  return (
    <StoryTeaser
      variant="opinion"
      block="yellow"
      title={<a href="#story">Paper Weather</a>}
      picture={
        <img
          src="/pictures/rain-bridge.jpg"
          width={823}
          height={1200}
          alt=""
        />
      }
      summary="Rain, wind and one very large wave."
      details="Until 28 February"
    >
      <Button variant="main">Book a ticket</Button>
      <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>
        {saved ? "Saved" : "Save"}
      </Button>
    </StoryTeaser>
  );
}
