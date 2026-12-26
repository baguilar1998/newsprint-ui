import { SiteHeader } from "newsprint-ui";

export default function ManyLinksExample() {
  return (
    <SiteHeader
      name={<a href="#front">Proof</a>}
      label="Main, with many links"
    >
      <a href="#stories">Stories</a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
      <a href="#interviews">Interviews</a>
      <a href="#prints" aria-current="page">
        Prints
      </a>
      <a href="#photography">Photography</a>
      <a href="#letters">Letters</a>
      <a href="#shop">Shop</a>
    </SiteHeader>
  );
}
