import { Field, TextInput } from "newsprint-ui";

export default function Limits() {
  return (
    <Field
      label="Day of your visit"
      hint="The show runs from 4 December 2026 to 14 March 2027."
    >
      <TextInput
        type="date"
        name="visit"
        min="2026-12-04"
        max="2027-03-14"
        defaultValue="2026-12-18"
      />
    </Field>
  );
}
