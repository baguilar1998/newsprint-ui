import { Checkbox, FieldGroup } from "newsprint-ui";

export default function Group() {
  return (
    <FieldGroup
      label="Topics"
      hint="Choose as many as you like."
    >
      <Checkbox
        name="topics"
        value="painting"
        defaultChecked
      >
        Painting
      </Checkbox>
      <Checkbox name="topics" value="photography">
        Photography
      </Checkbox>
      <Checkbox name="topics" value="books" defaultChecked>
        Books
      </Checkbox>
    </FieldGroup>
  );
}
