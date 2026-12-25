import { Notice } from "newsprint-ui";

export default function IconText() {
  return (
    <Notice variant="error" iconText="Erreur :" lang="fr">
      Votre lettre n’a pas été envoyée.
    </Notice>
  );
}
