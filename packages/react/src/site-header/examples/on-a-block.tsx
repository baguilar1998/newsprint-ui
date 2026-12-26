import { Button, SiteHeader } from "newsprint-ui";

export default function OnABlockExample() {
  return (
    <SiteHeader
      data-np-block="yellow"
      name={<a href="#front">Proof</a>}
      label="Main, on a block"
      actions={<Button>Sign in</Button>}
    >
      <a href="#stories" aria-current="page">
        Stories
      </a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
    </SiteHeader>
  );
}
