import { SiteFooter } from "newsprint-ui";

export default function OnlyLinks() {
  return (
    <SiteFooter label="Small print">
      <a href="#terms">Terms</a>
      <a href="#privacy">Privacy</a>
      <a href="#cookies">Cookies</a>
    </SiteFooter>
  );
}
