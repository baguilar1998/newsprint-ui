import {
  Field,
  Heading,
  Questionnaire,
  Radio,
  RadioGroup,
  Text,
  TextArea,
} from "newsprint-ui";
import { useState } from "react";

export default function AfterAVisit() {
  const [isSent, setIsSent] = useState(false);

  return (
    <Questionnaire
      onSubmit={(event) => {
        event.preventDefault();
        // new FormData(event.currentTarget) has every answer.
        setIsSent(true);
      }}
      result={
        isSent && (
          <>
            <Heading>Thank you</Heading>
            <Text>We read every answer on Mondays.</Text>
          </>
        )
      }
    >
      <RadioGroup
        label="How was your visit?"
        name="visit"
        required
      >
        <Radio value="good">Good</Radio>
        <Radio value="mixed">Some of it was</Radio>
        <Radio value="bad">Not good</Radio>
      </RadioGroup>
      <Field label="Which work stayed with you?">
        <TextArea name="work" rows={3} />
      </Field>
      <RadioGroup label="Will you come back?" name="back">
        <Radio value="yes">Yes</Radio>
        <Radio value="no">No</Radio>
      </RadioGroup>
    </Questionnaire>
  );
}
