import type { Meta, StoryObj } from "@storybook/react-vite";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { Checkbox } from "../checkbox/index.ts";
import { Field, FieldGroup } from "../field/index.ts";
import { Heading } from "../heading/index.ts";
import { Radio, RadioGroup } from "../radio-group/index.ts";
import { Text } from "../text/index.ts";
import { TextArea } from "../text-area/index.ts";
import { TextInput } from "../text-input/index.ts";
import BranchExample from "./examples/branch.tsx";
import OnABlockExample from "./examples/on-a-block.tsx";
import OtherWordsExample from "./examples/other-words.tsx";
import QuizExample from "./examples/quiz.tsx";
import SeveralFieldsExample from "./examples/several-fields.tsx";
import VisitExample from "./examples/visit.tsx";
import { Questionnaire } from "./index.ts";

const meta = {
  title: "Components/Questionnaire",
  component: Questionnaire,
  args: { onSubmit: (event) => event.preventDefault() },
} satisfies Meta<typeof Questionnaire>;

export default meta;
type Story = StoryObj<typeof meta>;

const room = (
  <RadioGroup key="room" label="Which room did you like best?" name="room" required>
    <Radio value="paper">The paper room</Radio>
    <Radio value="quilts" hint="On the first floor">
      The quilts
    </Radio>
    <Radio value="none">None of them</Radio>
  </RadioGroup>
);

const words = (
  <Field key="words" label="What would you tell a friend?" hint="A few words are enough.">
    <TextArea name="words" />
  </Field>
);

const contact = (
  <FieldGroup key="contact" label="Where can we write to you?">
    <Field label="Your name">
      <TextInput name="name" />
    </Field>
    <Field label="Your email" required error="Write an email, such as ines@example.com.">
      <TextInput name="email" type="email" defaultValue="ines" />
    </Field>
    <Checkbox name="print">You may print my answers</Checkbox>
  </FieldGroup>
);

const thanks = (
  <>
    <Heading>Thank you</Heading>
    <Text>We read every answer on Mondays.</Text>
  </>
);

export const Plain: Story = { args: { children: [room, words, contact] } };
export const AfterAVisit: Story = { render: () => <VisitExample /> };
export const Quiz: Story = { render: () => <QuizExample /> };
export const OnlyIf: Story = { render: () => <BranchExample /> };
export const SeveralFields: Story = { render: () => <SeveralFieldsExample /> };
export const InAnotherLanguage: Story = { render: () => <OtherWordsExample /> };
export const OnABlock: Story = { render: () => <OnABlockExample /> };
export const OneQuestion: Story = { args: { children: words } };
export const Result: Story = { args: { result: thanks, children: [room, words] } };

export const SlowToSend: Story = {
  args: {
    onSubmit: undefined,
    action: () => new Promise((resolve) => setTimeout(resolve, 3000)),
    children: words,
  },
};

export const WithAPicture: Story = {
  args: {
    children: [
      <div key="horses" style={{ display: "grid", gap: "var(--np-space-6)" }}>
        <img src={horseFair} alt="Horses led around a market square." style={{ width: "100%" }} />
        <RadioGroup label="Who painted these horses?" name="horses">
          <Radio value="bonheur">Rosa Bonheur</Radio>
          <Radio value="stubbs">George Stubbs</Radio>
        </RadioGroup>
      </div>,
      words,
    ],
  },
};

export const LongWords: Story = {
  render: () => (
    <div style={{ width: 288 }}>
      <Questionnaire
        nextText="Zur nächsten Frage gehen"
        backText="Zurück zur vorherigen Frage"
        countText={({ current, total }) => `Donaudampfschifffahrtsgesellschaftskapitänsfrage ${current} von ${total}`}
      >
        <RadioGroup label="Was wissen Sie über die Donaudampfschifffahrtsgesellschaftskapitäne?" name="a" required>
          <Radio value="much">Donaudampfschifffahrtsgesellschaftskapitänsmützensammlung</Radio>
          <Radio value="none">Nichts</Radio>
        </RadioGroup>
        {words}
      </Questionnaire>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Questionnaire>
        {room}
        {words}
      </Questionnaire>
    </div>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: () => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-16)" }}>
          <Text size="base">{place}</Text>
          <Questionnaire>
            {room}
            {words}
            {contact}
          </Questionnaire>
          <Questionnaire>{contact}</Questionnaire>
          <Questionnaire result={thanks} />
        </div>
      )}
    </EveryLook>
  ),
};
