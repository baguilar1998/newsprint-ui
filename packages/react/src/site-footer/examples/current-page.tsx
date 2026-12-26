import { SiteFooter } from "newsprint-ui";

export default function CurrentPage() {
  return (
    <SiteFooter name="Épreuve" label="Pied de page">
      <a href="#contact">Contact</a>
      <a href="#archives" aria-current="page">
        Archives
      </a>
    </SiteFooter>
  );
}
