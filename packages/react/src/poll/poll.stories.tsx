import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { EveryLook, everyLook } from "../../stories/every-look.tsx";
import { ArticleText } from "../article-text/index.ts";
import ClosedExample from "./examples/closed.tsx";
import OtherWordsExample from "./examples/other-words.tsx";
import SendingExample from "./examples/sending.tsx";
import { Poll, type PollOption, type PollProps } from "./index.ts";

const options: PollOption[] = [
  { value: "yes", label: "Yes, every Thursday", votes: 812 },
  { value: "summer", label: "Only in summer", votes: 301 },
  { value: "no", label: "No", votes: 91 },
];

const meta = {
  title: "Components/Poll",
  component: Poll,
  args: { question: "Should the museum stay open late?", options, onVote: () => {} },
} satisfies Meta<typeof Poll>;

export default meta;
type Story = StoryObj<typeof meta>;

function Counting({ options: start, ...props }: PollProps) {
  const [counted, setCounted] = useState(start);
  return (
    <Poll
      {...props}
      options={counted}
      onVote={(value) =>
        setCounted(
          counted.map((option) => ({ ...option, votes: (option.votes ?? 0) + Number(option.value === value) })),
        )
      }
    />
  );
}

const failing = () => Promise.reject(new Error("No connection"));

export const Start: Story = { render: (args) => <Counting {...args} /> };
export const Voted: Story = { args: { voted: "summer" } };
export const Closed: Story = { render: () => <ClosedExample /> };
export const ClosedAfterAVote: Story = { args: { closed: true, voted: "no" } };
export const ResultsFirst: Story = {
  args: { seeResultsText: "See the results" },
  render: (args) => <Counting {...args} />,
};
export const Sending: Story = { render: () => <SendingExample /> };
export const NeverAnswers: Story = { args: { onVote: () => new Promise(() => {}) } };
export const Fails: Story = { args: { onVote: failing } };
export const OtherWords: Story = { render: () => <OtherWordsExample /> };

export const FirstVote: Story = {
  args: { options: options.map((option) => ({ ...option, votes: 0 })) },
  render: (args) => <Counting {...args} />,
};
export const NoVotes: Story = {
  args: { closed: true, options: options.map((option) => ({ ...option, votes: 0 })) },
};
export const Tie: Story = {
  args: { closed: true, options: options.map((option) => ({ ...option, votes: 1 })) },
};
export const AlmostAll: Story = {
  args: {
    voted: "no",
    options: [
      { value: "yes", label: "Yes", votes: 1_204_611 },
      { value: "no", label: "No", votes: 212 },
    ],
  },
};

export const LongAnswers: Story = {
  render: () => {
    const long = [
      {
        value: "a",
        label:
          "Yes, but only when there is a show that many people want to see and enough guards to keep every room open",
        votes: 40,
      },
      { value: "b", label: "Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen", votes: 61 },
    ];
    return (
      <div style={{ display: "grid", gap: "var(--np-space-12)", maxWidth: 320 }}>
        <Poll question="Should the museum stay open late?" options={long} />
        <Poll question="Should the museum stay open late?" options={long} voted="b" />
      </div>
    );
  },
};

export const RightToLeft: Story = {
  render: () => {
    const words = {
      question: "هل يفتح المتحف أبوابه مساءً؟",
      options: [
        { value: "yes", label: "نعم", votes: 8120 },
        { value: "no", label: "لا", votes: 3 },
      ],
      voteText: "صوّت",
      yourVoteText: "صوتك",
      votesText: ({ written }: { written: string }) => `${written} صوت`,
    };
    return (
      <div dir="rtl" style={{ display: "grid", gap: "var(--np-space-12)" }}>
        <Poll lang="ar-EG" {...words} />
        <Poll lang="ar-EG" {...words} voted="yes" />
      </div>
    );
  },
};

export const InAnArticle: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <ArticleText aside={<p>By Ines Calloway</p>}>
      <p>On Thursdays the museum stays open until nine. The rooms are quiet then, and the light is low.</p>
      <Counting {...args} hint="Closes on Friday. Anyone can vote." seeResultsText="See the results" />
      <p>The guards say they like it too. The last visitors leave slowly, and nobody runs.</p>
      <Poll {...args} data-np-block="blue" question="And on Mondays?" voted="yes" />
      <p>The museum decides in spring.</p>
    </ArticleText>
  ),
};

export const EveryState: Story = {
  parameters: everyLook,
  render: (args) => (
    <EveryLook>
      {(place) => (
        <div style={{ display: "grid", gap: "var(--np-space-12)" }}>
          <Poll {...args} question={`To vote. ${place}`} hint="Closes on Friday." seeResultsText="See the results" />
          <Poll {...args} question={`After a vote. ${place}`} voted="summer" />
          <Poll {...args} question={`Closed. ${place}`} closed />
        </div>
      )}
    </EveryLook>
  ),
};
