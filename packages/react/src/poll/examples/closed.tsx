import { Poll } from "newsprint-ui";

export default function Closed() {
  return (
    <Poll
      question="Best cover?"
      closed
      options={[
        { value: "may", label: "May", votes: 640 },
        { value: "june", label: "June", votes: 640 },
        { value: "october", label: "October", votes: 311 },
      ]}
    />
  );
}
