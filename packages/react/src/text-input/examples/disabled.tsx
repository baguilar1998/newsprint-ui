import { Field, TextInput } from "newsprint-ui";

export default function Disabled() {
  return (
    <Field
      label="Web address"
      hint="You can change this after the story is saved."
    >
      <TextInput disabled value="berlin-blue" />
    </Field>
  );
}
