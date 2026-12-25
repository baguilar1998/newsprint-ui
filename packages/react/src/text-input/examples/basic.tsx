import { Field, TextInput } from "newsprint-ui";

export default function Basic() {
  return (
    <Field label="Title">
      <TextInput
        name="title"
        defaultValue="The blue that came from Berlin"
      />
    </Field>
  );
}
