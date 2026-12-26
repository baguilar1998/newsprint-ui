import { SiteHeader } from "newsprint-ui";

export default function BasicExample() {
  return (
    <SiteHeader name={<a href="#front">Proof</a>}>
      <a href="#stories" aria-current="page">
        Stories
      </a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
    </SiteHeader>
  );
}
