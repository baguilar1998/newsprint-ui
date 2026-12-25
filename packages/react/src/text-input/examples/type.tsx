import { Field, TextInput } from "newsprint-ui";

export default function Type() {
  return (
    <Field label="The show opens on">
      <TextInput
        type="date"
        name="opens"
        defaultValue="2026-12-18"
      />
    </Field>
  );
}
