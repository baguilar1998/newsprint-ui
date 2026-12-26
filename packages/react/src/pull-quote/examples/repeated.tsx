import { PullQuote, Text } from "newsprint-ui";

export default function Repeated() {
  return (
    <>
      <Text>
        The darkest blue sits in the hollow of the wave. The
        blue is what made the distance possible.
      </Text>
      <PullQuote block="blue" aria-hidden="true">
        The blue is what made the distance possible.
      </PullQuote>
    </>
  );
}
