import {
  Button,
  Heading,
  Questionnaire,
  Radio,
  RadioGroup,
  Text,
} from "newsprint-ui";
import { useState } from "react";

export default function Quiz() {
  const [painter, setPainter] = useState("");

  return (
    <Questionnaire
      sendText="Show my painter"
      onSubmit={(event) => {
        event.preventDefault();
        const answers = new FormData(event.currentTarget);
        const isEarly = answers.get("hour") === "dawn";
        setPainter(
          isEarly ? "Claude Monet" : "Georges de La Tour",
        );
      }}
      result={
        painter && (
          <>
            <Text size="base">You are</Text>
            <Heading>{painter}</Heading>
            <Button
              variant="text"
              onClick={() => setPainter("")}
            >
              Start again
            </Button>
          </>
        )
      }
    >
      <RadioGroup
        label="When do you work best?"
        name="hour"
        required
      >
        <Radio value="dawn">Before breakfast</Radio>
        <Radio value="night">By candlelight</Radio>
      </RadioGroup>
      <RadioGroup
        label="What do you look at?"
        name="subject"
        required
      >
        <Radio value="light">The light</Radio>
        <Radio value="faces">The faces</Radio>
      </RadioGroup>
    </Questionnaire>
  );
}
