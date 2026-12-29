import {
  Button,
  Card,
  Field,
  TextInput,
} from "newsprint-ui";

export default function SignUp() {
  return (
    <Card title="One letter a week" block="yellow">
      <p>What we saw, read and argued about.</p>
      <form
        style={{
          display: "grid",
          gap: "var(--np-space-3)",
        }}
      >
        <Field label="Email">
          <TextInput type="email" name="email" required />
        </Field>
        <Button
          type="submit"
          variant="main"
          style={{ justifySelf: "start" }}
        >
          Sign up
        </Button>
      </form>
    </Card>
  );
}
