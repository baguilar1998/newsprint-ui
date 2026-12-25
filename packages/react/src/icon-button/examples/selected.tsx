import { CheckIcon, IconButton } from "newsprint-ui";
import { useState } from "react";

export default function Selected() {
  const [visited, setVisited] = useState(true);
  return (
    <IconButton
      label="Visited"
      aria-pressed={visited}
      onClick={() => setVisited(!visited)}
    >
      <CheckIcon />
    </IconButton>
  );
}
