import { Field, FieldGroup, TextInput } from "newsprint-ui";

export default function HiddenLabels() {
  return (
    <FieldGroup
      label="Links"
      hint="Up to three pages about your work."
    >
      {[1, 2, 3].map((n) => (
        <Field key={n} label={`Link ${n}`} hideLabel>
          <TextInput
            type="url"
            name="links"
            placeholder="https://"
          />
        </Field>
      ))}
    </FieldGroup>
  );
}
