import { Button, Dialog, Text } from "newsprint-ui";
import { useState } from "react";

export default function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        About this print
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="The Great Wave"
      >
        <Text>
          Katsushika Hokusai drew it when he was about
          seventy. Thousands of copies were printed, and no
          two blues are quite the same.
        </Text>
      </Dialog>
    </>
  );
}
