import type { Meta, StoryObj } from "@storybook/react-vite";
import { type FormEvent, useRef, useState } from "react";
import {
  Button,
  Checkbox,
  Field,
  FieldGroup,
  Heading,
  Notice,
  Radio,
  RadioGroup,
  Select,
  Text,
  TextArea,
  TextInput,
  TextLink,
} from "../index.ts";

const meta = { title: "Together/Forms", parameters: { layout: "fullscreen" } } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const firstMistake = ":is(input, select, textarea)[aria-invalid], [role=radiogroup][aria-invalid] input";

type Errors = Partial<Record<"name" | "section" | "letter" | "print" | "rules", string>>;

function findErrors(answers: FormData): Errors {
  return {
    name: answers.get("name") ? undefined : "Write your name, or the name you publish under.",
    section: answers.get("section") ? undefined : "Choose a section.",
    letter: answers.get("letter") ? undefined : "Write your letter.",
    print: answers.get("print") ? undefined : "Choose where we may print it.",
    rules: answers.get("rules") ? undefined : "Agree to the house rules to send your letter.",
  };
}

function LetterForm({ startWithErrors = false }) {
  const [errors, setErrors] = useState<Errors>(startWithErrors ? findErrors(new FormData()) : {});
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const count = Object.values(errors).filter(Boolean).length;

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = findErrors(new FormData(event.currentTarget));
    setErrors(found);
    setSent(!Object.values(found).some(Boolean));
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(firstMistake)?.focus());
  };

  return (
    <main
      style={{
        display: "grid",
        gap: "var(--np-space-8)",
        maxWidth: "var(--np-layout-article-width)",
        padding: "var(--np-space-8) var(--np-layout-margin) var(--np-space-16)",
      }}
    >
      <div style={{ display: "grid", gap: "var(--np-space-3)" }}>
        <Heading level={1} size="display">
          Write to the editor
        </Heading>
        <Text>We print a few letters every Sunday, and answer all of them.</Text>
      </div>
      <form ref={form} noValidate onSubmit={send} style={{ display: "grid", gap: "var(--np-space-6)" }}>
        <Field label="Your name" error={errors.name} required>
          <TextInput name="name" autoComplete="name" />
        </Field>
        <Field label="Username" hint="Only if you have an account.">
          <TextInput name="username" before="@" autoCapitalize="none" spellCheck={false} />
        </Field>
        <Field label="Section" error={errors.section} required>
          <Select name="section" defaultValue="">
            <option value="" disabled>
              Choose a section
            </option>
            <option>Art</option>
            <option>Books</option>
            <option>Photography</option>
          </Select>
        </Field>
        <Field label="Your letter" hint="Up to 200 words. We may shorten it." error={errors.letter} required>
          <TextArea name="letter" rows={6} />
        </Field>
        <RadioGroup label="Where may we print it?" name="print" error={errors.print} required>
          <Radio value="all">On paper and on this site</Radio>
          <Radio value="site" hint="You can take it down at any time.">
            Only on this site
          </Radio>
        </RadioGroup>
        <FieldGroup label="Send me letters about">
          <Checkbox name="topics" value="shows" defaultChecked>
            New shows
          </Checkbox>
          <Checkbox name="topics" value="books">
            Books
          </Checkbox>
        </FieldGroup>
        <Checkbox name="rules" error={errors.rules} required>
          I agree to the <TextLink href="#rules">house rules</TextLink>
        </Checkbox>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--np-space-3) var(--np-space-6)" }}>
          <Button variant="main" type="submit">
            Send letter
          </Button>
          <Button variant="text">Cancel</Button>
        </div>
        <Notice variant={sent ? "success" : "error"}>
          {sent && "Your letter is on its way. Thank you."}
          {count > 0 && `${count} ${count === 1 ? "answer needs" : "answers need"} another look.`}
        </Notice>
      </form>
    </main>
  );
}

export const ALetter: Story = { render: () => <LetterForm /> };
export const ALetterWithMistakes: Story = { render: () => <LetterForm startWithErrors /> };
