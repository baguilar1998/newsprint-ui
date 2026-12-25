import { Field, TextInput } from "newsprint-ui";

export default function LabelAndHint() {
  return (
    <Field
      label="Email"
      hint="We only use it to send your letter."
    >
      <TextInput
        type="email"
        name="email"
        autoComplete="email"
      />
    </Field>
  );
}
