import {
  Button,
  Field,
  Popover,
  TextInput,
} from "newsprint-ui";

export default function Explain() {
  return (
    <div>
      <Field label="Phone number">
        <TextInput type="tel" autoComplete="tel" />
      </Field>
      <Button variant="text" popoverTarget="why">
        Why do we ask?
      </Button>
      <Popover id="why" label="Why we ask">
        <p>
          We call you only if a show is cancelled on the day
          of your visit.
        </p>
      </Popover>
    </div>
  );
}
