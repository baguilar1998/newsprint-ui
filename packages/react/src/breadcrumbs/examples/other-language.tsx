import { Breadcrumbs } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <Breadcrumbs
      lang="fr"
      label="Fil d’Ariane"
      current="Pommes"
    >
      <a href="#oeuvres">Œuvres</a>
      <a href="#peinture">Peinture</a>
    </Breadcrumbs>
  );
}
