import { SiteFooter } from "newsprint-ui";

export default function Note() {
  return (
    <SiteFooter
      name="Canal Print Museum"
      label="The museum"
      note={
        <>
          <address>14 Canal Street, Leeds</address>
          <p>Open Tuesday to Sunday, 10 to 6.</p>
        </>
      }
    >
      <a href="#visit">Visit</a>
      <a href="#press">Press</a>
      <a href="#jobs">Jobs</a>
    </SiteFooter>
  );
}
