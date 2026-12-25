"use client";

import { Button } from "newsprint-ui";
import { useState } from "react";

export function SaveButton() {
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const save = () => {
    setState("saving");
    setTimeout(() => setState("saved"), 800);
  };

  return (
    <Button loading={state === "saving"} loadingText="Saving…" aria-pressed={state === "saved"} onClick={save}>
      Save
    </Button>
  );
}
