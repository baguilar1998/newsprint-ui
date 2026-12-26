import { SiteFooter } from "newsprint-ui";

export default function Links() {
  return (
    <SiteFooter name={<a href="#front">Proof</a>}>
      <a href="#about">About</a>
      <a href="#terms">Terms</a>
      <a href="#privacy">Privacy</a>
    </SiteFooter>
  );
}
