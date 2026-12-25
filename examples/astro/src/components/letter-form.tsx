import {
  Button,
  Checkbox,
  CloseIcon,
  Field,
  FieldGroup,
  Heading,
  IconButton,
  Notice,
  Radio,
  RadioGroup,
  Select,
  TagList,
  Text,
  TextArea,
  TextInput,
  TextLink,
} from "newsprint-ui";

export function LetterForm() {
  return (
    <form aria-label="Letter" style={{ display: "grid", gap: 24, maxWidth: 480 }}>
      <Heading level={2}>Write to the editor</Heading>
      <Text>
        Read the <TextLink href="#rules">house rules</TextLink> first.
      </Text>
      <Notice>We answer every letter.</Notice>
      <Field label="Your name" hint="As we should print it." required>
        <TextInput name="name" />
      </Field>
      <Field label="Section">
        <Select name="section">
          <option>Art</option>
          <option>Books</option>
        </Select>
      </Field>
      <Field label="Letter" error="Write at least 10 words.">
        <TextArea name="letter" />
      </Field>
      <RadioGroup label="Where may we print it?" name="print" defaultValue="paper">
        <Radio value="paper">On paper</Radio>
        <Radio value="site">On this site</Radio>
      </RadioGroup>
      <FieldGroup label="Send me letters about">
        <Checkbox name="topics" value="shows">
          Shows
        </Checkbox>
        <Checkbox name="topics" value="books">
          Books
        </Checkbox>
      </FieldGroup>
      <div>
        <Button variant="text">Cancel</Button>
        <IconButton label="Close">
          <CloseIcon />
        </IconButton>
      </div>
      <TagList aria-label="Topics">
        <TextLink href="#ink">Ink</TextLink>
        <TextLink href="#paper">Paper</TextLink>
      </TagList>
    </form>
  );
}
