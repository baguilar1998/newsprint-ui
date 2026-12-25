import { Button, Notice } from "newsprint-ui";
import { useState } from "react";

export default function Success() {
  const [saved, setSaved] = useState(false);
  return (
    <>
      <Button onClick={() => setSaved(true)}>Save</Button>
      <Notice variant="success">
        {saved && "Your story is saved."}
      </Notice>
    </>
  );
}
