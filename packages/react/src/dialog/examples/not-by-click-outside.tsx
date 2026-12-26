import {
  Button,
  Dialog,
  DialogActions,
  Field,
  TextArea,
} from "newsprint-ui";
import { useRef } from "react";

export default function NotByClickOutside() {
  const review = useRef<HTMLDialogElement>(null);
  const close = () => review.current?.close();
  return (
    <>
      <Button onClick={() => review.current?.showModal()}>
        Write a review
      </Button>
      <Dialog
        ref={review}
        closedby="closerequest"
        title="Your review"
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            close();
          }}
        >
          <Field label="What did you see?">
            <TextArea name="review" rows={8} />
          </Field>
          <DialogActions>
            <Button variant="text" onClick={close}>
              Cancel
            </Button>
            <Button variant="main" type="submit">
              Publish
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
