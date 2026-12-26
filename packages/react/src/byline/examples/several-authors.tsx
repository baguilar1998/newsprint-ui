import { Byline } from "newsprint-ui";

const authors = [
  "Ines Calloway",
  "Marc Oyelaran",
  "Tomas Adeyemi",
];

export default function SeveralAuthors() {
  return (
    <Byline authors={authors} date="4 December 2026" />
  );
}
