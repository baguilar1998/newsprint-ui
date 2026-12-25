import { Button, Field, TextInput } from "newsprint-ui";
import { type FormEvent, useRef, useState } from "react";

export default function ErrorAfterSending() {
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const send = (event: FormEvent) => {
    event.preventDefault();
    const isEmail = /.@./.test(input.current?.value ?? "");
    setError(
      isEmail
        ? ""
        : "Write an email, such as ines@example.com.",
    );
    if (!isEmail) input.current?.focus();
  };

  return (
    <form noValidate onSubmit={send}>
      <Field label="Your email" error={error} required>
        <TextInput
          ref={input}
          type="email"
          name="email"
          defaultValue="ines"
          autoComplete="email"
        />
      </Field>
      <Button
        variant="main"
        type="submit"
        style={{ marginTop: "var(--np-space-4)" }}
      >
        Subscribe
      </Button>
    </form>
  );
}
