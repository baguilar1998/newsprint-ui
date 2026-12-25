import { Button } from "newsprint-ui";
import { useState } from "react";

export default function Selected() {
  const [saved, setSaved] = useState(false);
  return (
    <Button
      aria-pressed={saved}
      onClick={() => setSaved(!saved)}
    >
      Save
    </Button>
  );
}
