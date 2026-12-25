import { Radio, RadioGroup } from "newsprint-ui";

export default function OnABlock() {
  return (
    <section
      data-np-block="pink"
      style={{ padding: "var(--np-space-4)" }}
    >
      <RadioGroup
        label="Was this story useful?"
        name="useful"
      >
        <Radio value="yes">Yes</Radio>
        <Radio value="no">No</Radio>
      </RadioGroup>
    </section>
  );
}
