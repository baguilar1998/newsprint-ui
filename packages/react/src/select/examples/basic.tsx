import { Field, Select } from "newsprint-ui";

export default function Basic() {
  return (
    <Field label="Section" required>
      <Select name="section" defaultValue="">
        <option value="" disabled>
          Choose a section
        </option>
        <option>Art</option>
        <option>Books</option>
        <option>Photography</option>
      </Select>
    </Field>
  );
}
