import { AccordionItem, Button } from "newsprint-ui";
import { useState } from "react";

export default function YourOwnState() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AccordionItem
        title="Sources"
        open={open}
        onToggle={(event) =>
          setOpen(event.currentTarget.open)
        }
      >
        Two letters from 1893, and the printer’s own diary.
      </AccordionItem>
      <Button onClick={() => setOpen(!open)}>
        {open ? "Hide the sources" : "Show the sources"}
      </Button>
    </>
  );
}
