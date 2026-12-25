import { Radio, RadioGroup } from "newsprint-ui";

export default function Start() {
  return (
    <RadioGroup
      label="How often?"
      name="often"
      defaultValue="weekly"
    >
      <Radio value="daily">Every morning</Radio>
      <Radio value="weekly">Once a week</Radio>
      <Radio value="monthly">Once a month</Radio>
    </RadioGroup>
  );
}
