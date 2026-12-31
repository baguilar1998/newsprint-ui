import { Field, TextInput } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <div lang="fr">
      <Field label="Date de votre visite">
        <TextInput
          type="date"
          name="visite"
          defaultValue="2026-12-18"
          calendarText="Choisir une date"
          previousMonthText="Mois précédent"
          nextMonthText="Mois suivant"
        />
      </Field>
    </div>
  );
}
