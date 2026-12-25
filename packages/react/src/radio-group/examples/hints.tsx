import { Radio, RadioGroup } from "newsprint-ui";

export default function Hints() {
  return (
    <RadioGroup
      label="Your ticket"
      name="ticket"
      defaultValue="full"
    >
      <Radio value="full" hint="€14">
        Full price
      </Radio>
      <Radio value="student" hint="€7, with a student card">
        Student
      </Radio>
    </RadioGroup>
  );
}
