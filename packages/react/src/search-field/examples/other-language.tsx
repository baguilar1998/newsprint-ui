import { Field, SearchField } from "newsprint-ui";

export default function OtherLanguage() {
  return (
    <search>
      <form action="/recherche" lang="fr">
        <Field label="Rechercher dans la collection">
          <SearchField
            name="q"
            defaultValue="estampe"
            searchText="Rechercher"
            clearText="Effacer"
            loadingText="Recherche en cours…"
            countText={({ total }) =>
              total === 0
                ? "Aucune suggestion"
                : `${total} suggestion${total > 1 ? "s" : ""}`
            }
            suggestions={[
              { text: "estampe japonaise" },
              { text: "estampes du XIXe siècle" },
            ]}
          />
        </Field>
      </form>
    </search>
  );
}
