import { SiteHeader, SkipLink } from "newsprint-ui";

export default function SkipLinkExample() {
  return (
    <div>
      <SkipLink />
      <SiteHeader
        name={<a href="#front">Proof</a>}
        label="Main, after a skip link"
      >
        <a href="#stories">Stories</a>
        <a href="#works">Works</a>
        <a href="#shows">Shows</a>
      </SiteHeader>
    </div>
  );
}
