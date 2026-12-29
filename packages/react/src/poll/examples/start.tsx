import { Poll } from "newsprint-ui";
import { useState } from "react";

export default function Start() {
  const [votes, setVotes] = useState({ yes: 812, no: 391 });

  return (
    <Poll
      question="Open late?"
      options={[
        { value: "yes", label: "Yes", votes: votes.yes },
        { value: "no", label: "No", votes: votes.no },
      ]}
      onVote={(value) =>
        setVotes((old) => ({
          ...old,
          [value]: old[value as keyof typeof old] + 1,
        }))
      }
    />
  );
}
