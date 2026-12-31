import { Button, StoryTeaser } from "newsprint-ui";
import { useState } from "react";

export default function WithAButton() {
  const [isSaved, setIsSaved] = useState(false);
  return (
    <StoryTeaser
      variant="list"
      title={<a href="#mill">The mill by the river</a>}
      details="Textiles, by Tomas Adeyemi"
    >
      <Button
        aria-pressed={isSaved}
        aria-label="Save The mill by the river"
        onClick={() => setIsSaved(!isSaved)}
      >
        Save
      </Button>
    </StoryTeaser>
  );
}
