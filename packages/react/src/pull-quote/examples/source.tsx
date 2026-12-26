import { PullQuote } from "newsprint-ui";

export default function Source() {
  return (
    <PullQuote
      block="green"
      source={
        <>
          Ruth Abara, in <a href="#letters">Letters</a>
        </>
      }
    >
      “Look twice.”
    </PullQuote>
  );
}
