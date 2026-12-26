import {
  Button,
  Dialog,
  DialogActions,
  Field,
  TextArea,
  TextInput,
} from "newsprint-ui";
import { type FormEvent, useState } from "react";

export default function WithForm() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const close = () => setOpen(false);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (new FormData(form).get("letter")) {
      setError("");
      form.reset();
      close();
    } else {
      setError("Write your letter first.");
      form.letter.focus();
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Write to the editor
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Write to the editor"
      >
        <form noValidate onSubmit={send}>
          <Field label="Your name">
            <TextInput name="name" autoComplete="name" />
          </Field>
          <Field
            label="Your letter"
            hint="Up to 200 words."
            error={error}
            required
            style={{ marginTop: "var(--np-space-4)" }}
          >
            <TextArea name="letter" rows={4} />
          </Field>
          <DialogActions>
            <Button variant="text" onClick={close}>
              Cancel
            </Button>
            <Button variant="main" type="submit">
              Send
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
