import { SiteFooter } from "newsprint-ui";

export default function OnABlock() {
  return (
    <SiteFooter
      data-np-block="yellow"
      name="Proof"
      label="On a block"
      note="Printed in Leeds since 1998."
    >
      <a href="#about">About</a>
      <a href="#subscribe">Subscribe</a>
    </SiteFooter>
  );
}
