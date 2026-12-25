import { Field, TextArea } from "newsprint-ui";

export default function Basic() {
  return (
    <Field
      label="Letter to the editor"
      hint="We may shorten letters before we print them."
    >
      <TextArea name="letter" rows={5} />
    </Field>
  );
}
