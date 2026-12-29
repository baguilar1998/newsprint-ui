import {
  Field,
  Questionnaire,
  Select,
  TextInput,
} from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="pink"
      style={{ padding: "var(--np-space-8)" }}
    >
      <Questionnaire
        onSubmit={(event) => event.preventDefault()}
      >
        <Field label="What did you read this summer?">
          <TextInput name="book" autoComplete="off" />
        </Field>
        <Field label="Where did you read it?">
          <Select name="place">
            <option>At home</option>
            <option>On a train</option>
            <option>By the sea</option>
          </Select>
        </Field>
      </Questionnaire>
    </div>
  );
}
