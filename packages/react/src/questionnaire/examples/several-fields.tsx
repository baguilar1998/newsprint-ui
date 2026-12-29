import {
  Checkbox,
  Field,
  FieldGroup,
  Questionnaire,
  TextInput,
} from "newsprint-ui";

export default function SeveralFields() {
  return (
    <Questionnaire
      onSubmit={(event) => event.preventDefault()}
    >
      <FieldGroup
        label="Where can we write to you?"
        hint="Only about your answers."
      >
        <Field label="Your name">
          <TextInput name="name" autoComplete="name" />
        </Field>
        <Field label="Your email" required>
          <TextInput
            type="email"
            name="email"
            autoComplete="email"
          />
        </Field>
      </FieldGroup>
      <FieldGroup label="One last thing">
        <Checkbox name="print" value="yes">
          You may print my answers
        </Checkbox>
      </FieldGroup>
    </Questionnaire>
  );
}
