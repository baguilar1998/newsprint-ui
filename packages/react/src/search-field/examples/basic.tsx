import { Field, SearchField } from "newsprint-ui";

export default function Basic() {
  return (
    <search>
      <form action="/search">
        <Field label="Search the magazine">
          <SearchField name="q" />
        </Field>
      </form>
    </search>
  );
}
