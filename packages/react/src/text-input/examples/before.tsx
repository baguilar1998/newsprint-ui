import { Field, TextInput } from "newsprint-ui";

export default function Before() {
  return (
    <Field
      label="Username"
      hint="Letters, numbers and dashes. The @ is added for you."
    >
      <TextInput
        before="@"
        name="username"
        defaultValue="ines-calloway"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
      />
    </Field>
  );
}
