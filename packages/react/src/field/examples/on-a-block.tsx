import { Button, Field, TextInput } from "newsprint-ui";

export default function OnABlock() {
  return (
    <form
      data-np-block="yellow"
      onSubmit={(event) => event.preventDefault()}
      style={{
        display: "grid",
        gap: "var(--np-space-3)",
        justifyItems: "start",
        padding: "var(--np-space-4)",
      }}
    >
      <Field
        label="Email"
        hint="One letter, every Sunday."
        style={{ justifySelf: "stretch" }}
      >
        <TextInput
          type="email"
          name="email"
          autoComplete="email"
        />
      </Field>
      <Button variant="main" type="submit">
        Subscribe
      </Button>
    </form>
  );
}
