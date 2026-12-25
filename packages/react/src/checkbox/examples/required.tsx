import { Checkbox } from "newsprint-ui";

export default function Required() {
  return (
    <Checkbox
      name="regles"
      required
      requiredText="Obligatoire"
      lang="fr"
    >
      J’ai lu les règles
    </Checkbox>
  );
}
