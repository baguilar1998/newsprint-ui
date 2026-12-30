import { SearchField, SiteHeader } from "newsprint-ui";

export default function InAHeader() {
  return (
    <SiteHeader
      name={<a href="#front">Proof</a>}
      label="Main, with a search"
      actions={
        <search>
          <form
            action="/search"
            style={{ width: "13rem", maxWidth: "50vw" }}
          >
            <SearchField
              name="q"
              aria-label="Search Proof"
              placeholder="Search"
              suggestions={[
                { text: "Prussian blue" },
                { text: "printmaking" },
                { text: "shows this week" },
              ]}
            />
          </form>
        </search>
      }
    >
      <a href="#stories">Stories</a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
    </SiteHeader>
  );
}
