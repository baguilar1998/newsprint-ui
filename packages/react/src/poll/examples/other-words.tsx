import { Poll } from "newsprint-ui";

export default function OtherWords() {
  return (
    <Poll
      lang="fr"
      question="Ouvrir lundi ?"
      options={[
        { value: "oui", label: "Oui", votes: 8120 },
        { value: "non", label: "Non", votes: 4310 },
      ]}
      onVote={() => {}}
      voteText="Voter"
      sendingText="Envoi…"
      yourVoteText="Votre vote"
      votesText={({ votes, written }) =>
        votes < 2 ? `${votes} vote` : `${written} votes`
      }
    />
  );
}
