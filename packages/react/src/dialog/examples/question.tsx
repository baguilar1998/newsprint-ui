import {
  Button,
  Dialog,
  DialogActions,
  Text,
} from "newsprint-ui";
import { useState } from "react";

export default function Question() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Delete draft
      </Button>
      <Dialog
        role="alertdialog"
        open={open}
        onClose={close}
        title="Delete this draft?"
        aria-describedby="delete-draft"
      >
        <Text id="delete-draft">
          “A crooked stair in Chartres” has 1,200 words. You
          cannot get them back.
        </Text>
        <DialogActions>
          <Button variant="text" onClick={close}>
            Keep it
          </Button>
          <Button variant="main" onClick={close}>
            Delete the draft
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
