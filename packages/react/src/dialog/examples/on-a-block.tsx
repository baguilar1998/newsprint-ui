import {
  Button,
  Dialog,
  DialogActions,
  Text,
} from "newsprint-ui";
import { useState } from "react";

export default function OnABlock() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div
      data-np-block="pink"
      style={{ padding: "var(--np-space-4)" }}
    >
      <Button variant="main" onClick={() => setOpen(true)}>
        Book a ticket
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Two tickets for Sunday"
      >
        <Text>
          Slow Looms, 11.00. We keep them for you.
        </Text>
        <DialogActions>
          <Button onClick={close}>Another day</Button>
          <Button variant="main" onClick={close}>
            Book them
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
