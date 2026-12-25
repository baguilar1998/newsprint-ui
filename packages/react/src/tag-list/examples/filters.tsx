import { Button, TagList } from "newsprint-ui";
import { useState } from "react";

const kinds = ["Prints", "Quilts", "Photographs"];

export default function Filters() {
  const [chosen, setChosen] = useState("Prints");
  return (
    <TagList aria-label="Show">
      {kinds.map((kind) => (
        <Button
          key={kind}
          variant="text"
          aria-pressed={kind === chosen}
          onClick={() => setChosen(kind)}
        >
          {kind}
        </Button>
      ))}
    </TagList>
  );
}
