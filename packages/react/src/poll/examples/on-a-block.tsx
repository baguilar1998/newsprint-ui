import { Poll } from "newsprint-ui";

export default function OnABlock() {
  return (
    <Poll
      data-np-block="teal"
      question="Free entry?"
      voted="yes"
      options={[
        { value: "yes", label: "Always", votes: 933 },
        {
          value: "sunday",
          label: "On Sundays",
          votes: 702,
        },
        { value: "no", label: "No", votes: 88 },
      ]}
    />
  );
}
