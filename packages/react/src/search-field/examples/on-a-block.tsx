import { Field, SearchField } from "newsprint-ui";

export default function OnABlock() {
  return (
    <search>
      <form
        action="/recipes"
        data-np-block="teal"
        style={{ padding: "var(--np-space-6)" }}
      >
        <Field label="What is in your cupboard?">
          <SearchField
            name="q"
            placeholder="Rye, vermouth"
          />
        </Field>
      </form>
    </search>
  );
}
