import { Poll } from "newsprint-ui";

export default function Voted() {
  return (
    <Poll
      question="Best room?"
      voted="quilts"
      options={[
        { value: "waves", label: "Waves", votes: 1904 },
        { value: "quilts", label: "Quilts", votes: 1120 },
        { value: "stairs", label: "Stairs", votes: 407 },
      ]}
    />
  );
}
