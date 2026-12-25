import { Field, TextInput } from "newsprint-ui";

export default function ReadOnly() {
  return (
    <Field
      label="Private link"
      hint="Anyone with this link can read the draft."
    >
      <TextInput
        readOnly
        value="https://example.com/draft/berlin-blue"
      />
    </Field>
  );
}
