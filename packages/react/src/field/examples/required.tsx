import { Field, TextInput } from "newsprint-ui";

export default function Required() {
  return (
    <Field
      label="Nom"
      required
      requiredText="Obligatoire"
      lang="fr"
    >
      <TextInput name="nom" autoComplete="name" />
    </Field>
  );
}
