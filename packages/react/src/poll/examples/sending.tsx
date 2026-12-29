import { Poll } from "newsprint-ui";
import { useState } from "react";

/** Stands in for your server, which is down once. */
const send = async (isDown: boolean) => {
  await new Promise((done) => setTimeout(done, 1500));
  if (isDown) throw new Error("No connection");
};

export default function Sending() {
  const [tries, setTries] = useState(0);

  return (
    <Poll
      question="Print photos?"
      hint="The first try fails here."
      options={[
        { value: "often", label: "Often", votes: 58 },
        { value: "never", label: "Never", votes: 201 },
      ]}
      onVote={(value) => {
        console.log(`Sending ${value}`);
        setTries(tries + 1);
        return send(tries === 0);
      }}
    />
  );
}
