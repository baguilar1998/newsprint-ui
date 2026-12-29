import {
  Field,
  Questionnaire,
  Radio,
  RadioGroup,
  TextInput,
} from "newsprint-ui";

export default function InFrench() {
  return (
    <Questionnaire
      lang="fr"
      nextText="Continuer"
      backText="Revenir"
      sendText="Envoyer"
      sendingText="Envoi…"
      countText={({ current, total }) =>
        `Sur ${total} questions, la ${current}${current === 1 ? "re" : "e"}`
      }
      errorText={(control) =>
        control.name === "city"
          ? "Écrivez le nom d’une ville."
          : "Choisissez une réponse."
      }
      onSubmit={(event) => event.preventDefault()}
    >
      <RadioGroup
        label="Êtes-vous déjà venu ?"
        name="before"
        required
        requiredText="Obligatoire"
      >
        <Radio value="yes">Oui</Radio>
        <Radio value="no">Non</Radio>
      </RadioGroup>
      <Field
        label="D’où venez-vous ?"
        required
        requiredText="Obligatoire"
      >
        <TextInput
          name="city"
          autoComplete="address-level2"
        />
      </Field>
    </Questionnaire>
  );
}
