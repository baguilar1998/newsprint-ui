import { Poll } from "newsprint-ui";

const options = [
  { value: "yes", label: "Yes", votes: 1316 },
  { value: "no", label: "No", votes: 1733 },
];

export default function ResultsFirst() {
  return (
    <Poll
      question="Read on paper?"
      options={options}
      seeResultsText="See the results"
      onVote={() => {}}
    />
  );
}
