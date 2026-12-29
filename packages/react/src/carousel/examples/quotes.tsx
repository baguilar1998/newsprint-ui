import { Carousel, PullQuote } from "newsprint-ui";

export default function Quotes() {
  return (
    <Carousel
      lang="fr"
      label="Avis des lecteurs"
      layout="one"
      previousText="Précédent"
      nextText="Suivant"
      countText={({ first, total }) =>
        `${first} sur ${total}`
      }
    >
      <PullQuote>Un bleu profond.</PullQuote>
      <PullQuote>Je suis revenu trois fois.</PullQuote>
      <PullQuote>À voir le matin.</PullQuote>
    </Carousel>
  );
}
