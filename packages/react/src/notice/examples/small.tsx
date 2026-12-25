import { Button, Notice } from "newsprint-ui";
import { useState } from "react";

export default function Small() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button onClick={() => setFailed(true)}>
        Follow
      </Button>
      <Notice variant="error" size="small">
        {failed && "That did not work. Try again."}
      </Notice>
    </>
  );
}
