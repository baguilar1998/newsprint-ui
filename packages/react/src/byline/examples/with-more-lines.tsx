import { Button, Byline, StoryLabel } from "newsprint-ui";

export default function WithMoreLines() {
  return (
    <Byline
      authors={<a href="#ines">Ines Calloway</a>}
      date="18 December 2026"
    >
      <p>
        <StoryLabel block="blue">Printmaking</StoryLabel>, 6
        minute read
      </p>
      <div>
        <Button>Save</Button>
        <Button>Share</Button>
      </div>
    </Byline>
  );
}
