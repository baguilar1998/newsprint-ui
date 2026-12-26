"use client";

import { Button, Dialog, DialogActions, Field, TextInput } from "newsprint-ui";
import { useState } from "react";

export function WriteDialog() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState("");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Write to us</Button>
      <p data-testid="sent">{sent}</p>
      <Dialog open={open} onClose={() => setOpen(false)} title="Write to the gallery">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(String(new FormData(event.currentTarget).get("question")));
            setOpen(false);
          }}
        >
          <Field label="Your question">
            <TextInput name="question" />
          </Field>
          <DialogActions>
            <Button variant="main" type="submit">
              Send
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
