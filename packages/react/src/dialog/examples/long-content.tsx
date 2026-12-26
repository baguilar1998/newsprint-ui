import {
  Button,
  Dialog,
  DialogActions,
  Heading,
  Text,
} from "newsprint-ui";
import { useState } from "react";

const rules = {
  "What we print":
    "Stories about art that you have seen yourself. Tell us where it hangs, what it is made of, and what you noticed after ten minutes that you missed at first.",
  Length:
    "Between 800 and 1,500 words. A short piece that is finished is better than a long one that is not.",
  Pictures:
    "Send up to six. For each one we need the maker, the title, the year, and who owns the picture. We cannot print a picture if we do not know who took it.",
  Money:
    "We pay every writer the same, thirty days after the story comes out. If we ask for a story and then do not print it, we pay half.",
  "What happens next":
    "Two of us read every story. You will hear from us within three weeks, also when the answer is no.",
};

export default function LongContent() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Read the rules
      </Button>
      <Dialog
        open={open}
        onClose={close}
        title="Send us a story"
      >
        <div
          style={{
            display: "grid",
            gap: "var(--np-space-6)",
          }}
        >
          {Object.entries(rules).map(([name, rule]) => (
            <section key={name}>
              <Heading level={3}>{name}</Heading>
              <Text
                style={{ marginTop: "var(--np-space-2)" }}
              >
                {rule}
              </Text>
            </section>
          ))}
        </div>
        <DialogActions>
          <Button variant="main" onClick={close}>
            Start writing
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
