import { Byline } from "newsprint-ui";

export default function WithLinks() {
  return (
    <Byline
      authors={[
        <a key="ines" href="#ines">
          Ines Calloway
        </a>,
        <a key="marc" href="#marc">
          Marc Oyelaran
        </a>,
      ]}
      date={
        <time dateTime="2026-12-18">18 December 2026</time>
      }
    />
  );
}
