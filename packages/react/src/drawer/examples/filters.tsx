import {
  Button,
  Checkbox,
  DialogActions,
  Drawer,
  FieldGroup,
} from "newsprint-ui";
import { useState } from "react";

const filters = {
  Made: ["Before 1800", "1800 to 1900", "After 1900"],
  Technique: ["Woodcut", "Etching", "Lithograph"],
  Show: ["On the wall today", "With a picture"],
};

export default function Filters() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        {count ? `Filters (${count})` : "Filters"}
      </Button>
      <Drawer open={open} onClose={close} title="Filters">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const chosen = new FormData(
              event.currentTarget,
            );
            setCount([...chosen].length);
            close();
          }}
        >
          <div
            style={{
              display: "grid",
              gap: "var(--np-space-6)",
            }}
          >
            {Object.entries(filters).map(
              ([name, choices]) => (
                <FieldGroup key={name} label={name}>
                  {choices.map((choice) => (
                    <Checkbox
                      key={choice}
                      name={name}
                      value={choice}
                    >
                      {choice}
                    </Checkbox>
                  ))}
                </FieldGroup>
              ),
            )}
          </div>
          <DialogActions>
            <Button variant="text" type="reset">
              Clear all
            </Button>
            <Button variant="main" type="submit">
              Show the works
            </Button>
          </DialogActions>
        </form>
      </Drawer>
    </>
  );
}
