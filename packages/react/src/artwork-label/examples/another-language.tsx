import { ArtworkLabel } from "newsprint-ui";

export default function AnotherLanguage() {
  return (
    <ArtworkLabel
      level={3}
      title={
        <>
          <i lang="fr">Les Pommes</i> (Apples)
        </>
      }
      artist="Paul Cézanne"
    />
  );
}
