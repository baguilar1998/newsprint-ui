import { Pagination } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <Pagination
      lang="fr"
      label="Pages des œuvres"
      previousText="Page précédente"
      nextText="Page suivante"
      pageText={(page) => `Page ${page}`}
      current={2}
      total={2}
      linkTo={(page) => `#oeuvres-${page}`}
    />
  );
}
