import docs from "docs-of:questionnaire";
import { Button, Field, Heading, Questionnaire, Radio, RadioGroup, Text, TextInput } from "newsprint-ui";
import { useState } from "react";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect width="1200" height="600" data-np-block="yellow" />
        <rect x="900" y="260" width="100" height="340" data-np-block="orange" />
        <rect x="1000" y="330" width="100" height="270" data-np-block="pink" />
        <rect x="1100" y="290" width="100" height="310" data-np-block="blue" />
        <circle cx="950" cy="360" r="34" />
        <circle cx="1050" cy="520" r="34" />
        <circle cx="1150" cy="420" r="34" />
      </>
    ),
  },
  visit: {
    stacked: true,
    shapes: (
      <>
        <path d="M280 400V290a60 60 0 0 1 120 0v110z" data-np-block="green" />
        <path d="M312 400V304a28 28 0 0 1 56 0v96z" />
      </>
    ),
  },
  quiz: {
    stacked: true,
    shapes: (
      <>
        <rect x="270" y="320" width="130" height="80" />
        <path d="M285 320a50 50 0 0 1 100 0z" data-np-block="yellow" />
      </>
    ),
  },
  branch: {
    stacked: true,
    shapes: (
      <>
        <path d="M282 400V310L232 240l12-9 46 64 46-64 12 9-50 70v90z" />
        <circle cx="240" cy="236" r="26" data-np-block="teal" />
        <circle cx="342" cy="236" r="26" data-np-block="pink" />
      </>
    ),
  },
  "several-fields": {
    stacked: true,
    shapes: (
      <>
        <rect x="270" y="335" width="130" height="65" data-np-block="sand" />
        <path d="M270 335h130l-65 40z" />
      </>
    ),
  },
  "other-words": {
    stacked: true,
    shapes: (
      <>
        <rect x="280" y="250" width="40" height="150" data-np-block="blue" />
        <rect x="360" y="250" width="40" height="150" data-np-block="pink" />
        <circle cx="340" cy="325" r="14" />
      </>
    ),
  },
  "on-a-block": {
    stacked: true,
    shapes: (
      <>
        <rect width="400" height="400" data-np-block="blue" />
        <circle cx="300" cy="60" r="90" />
      </>
    ),
  },
};

function LargeQuestionnaire() {
  const [picture, setPicture] = useState("");
  return (
    <Questionnaire
      sendText="Show it"
      data-np-block="yellow"
      style={{ width: "min(100%, 20rem)", backgroundColor: "transparent" }}
      onSubmit={(event) => {
        event.preventDefault();
        const answers = new FormData(event.currentTarget);
        const isWide = answers.get("wall") === "wide";
        const isCalm = answers.get("mood") === "calm";
        setPicture(
          isWide ? (isCalm ? "A long horizon" : "A horse fair") : isCalm ? "A pressed leaf" : "A crooked stair",
        );
      }}
      result={
        picture && (
          <>
            <Text size="base">In your hall hangs</Text>
            <Heading>{picture}</Heading>
            <Button variant="text" onClick={() => setPicture("")}>
              Start again
            </Button>
          </>
        )
      }
    >
      <RadioGroup label="How is your wall?" name="wall" defaultValue="wide">
        <Radio value="wide">Wide</Radio>
        <Radio value="tall">Tall</Radio>
      </RadioGroup>
      <RadioGroup label="And your mood?" name="mood" defaultValue="calm">
        <Radio value="calm">Calm</Radio>
        <Radio value="restless">Restless</Radio>
      </RadioGroup>
    </Questionnaire>
  );
}

const sample = (
  <Questionnaire onSubmit={(event) => event.preventDefault()} style={{ width: "85%", marginInline: "auto" }}>
    <RadioGroup label="Paper or screen?" defaultValue="paper">
      <Radio value="paper">Paper</Radio>
      <Radio value="screen">Screen</Radio>
    </RadioGroup>
    <Field label="Since when?">
      <TextInput autoComplete="off" />
    </Field>
  </Questionnaire>
);

export default function QuestionnairePage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeQuestionnaire }} />;
}
