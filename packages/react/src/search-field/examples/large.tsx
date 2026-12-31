import { Field, SearchField } from "newsprint-ui";

export default function Large() {
  return (
    <search>
      <form action="/search">
        <Field
          label="Search 214 issues"
          hint="A name, a place, a technique or a year."
        >
          <SearchField
            name="q"
            size="large"
            defaultValue="Berlin blue"
          />
        </Field>
      </form>
    </search>
  );
}
