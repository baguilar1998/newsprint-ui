import { Field, Select } from "newsprint-ui";

export default function Groups() {
  return (
    <Field label="Museum">
      <Select name="museum">
        <optgroup label="Berlin">
          <option>Alte Nationalgalerie</option>
          <option>Bode-Museum</option>
        </optgroup>
        <optgroup label="Paris">
          <option>Musée d’Orsay</option>
          <option>Petit Palais</option>
        </optgroup>
      </Select>
    </Field>
  );
}
