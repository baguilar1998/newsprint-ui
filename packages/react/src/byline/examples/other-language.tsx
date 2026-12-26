import { Byline } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <Byline
      lang="es"
      authors={["Inés Calloway", "Marc Oyelaran"]}
      byText="Por"
      andText="y"
      date="18 de diciembre de 2026"
    />
  );
}
