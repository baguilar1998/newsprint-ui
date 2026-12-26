import { Field, TextInput } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <div lang="fr">
      <Field label="Date de votre visite">
        <TextInput
          type="date"
          name="visite"
          defaultValue="2026-12-18"
          dateWords={{
            open: "Choisir une date",
            previousMonth: "Mois précédent",
            nextMonth: "Mois suivant",
          }}
        />
      </Field>
    </div>
  );
}
