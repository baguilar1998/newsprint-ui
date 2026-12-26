import { Button, SiteHeader } from "newsprint-ui";

export default function DarkExample() {
  return (
    <SiteHeader
      data-np-scheme="dark"
      name={<a href="#front">Proof</a>}
      label="Main, in dark"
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
