import {
  Checkbox,
  FieldGroup,
  Questionnaire,
  Radio,
  RadioGroup,
} from "newsprint-ui";
import { useState } from "react";

export default function OnlyIf() {
  const [reads, setReads] = useState("yes");

  return (
    <Questionnaire
      onSubmit={(event) => event.preventDefault()}
    >
      <RadioGroup
        label="Do you read our Sunday letter?"
        name="reads"
        value={reads}
        onValueChange={setReads}
      >
        <Radio value="yes">Yes</Radio>
        <Radio value="no">No</Radio>
      </RadioGroup>
      {reads === "yes" && (
        <FieldGroup label="Which parts do you read?">
          <Checkbox name="parts" value="reviews">
            Reviews
          </Checkbox>
          <Checkbox name="parts" value="shows">
            New shows
          </Checkbox>
        </FieldGroup>
      )}
      <RadioGroup
        label="Do you buy the paper too?"
        name="paper"
      >
        <Radio value="often">Often</Radio>
        <Radio value="never">Never</Radio>
      </RadioGroup>
    </Questionnaire>
  );
}
