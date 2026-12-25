import { Select } from "newsprint-ui";

export default function Order() {
  return (
    <Select variant="text" aria-label="Order">
      <option>Newest first</option>
      <option>Oldest first</option>
      <option>Most read</option>
    </Select>
  );
}
