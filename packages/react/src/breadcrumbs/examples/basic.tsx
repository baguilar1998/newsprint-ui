import { Breadcrumbs } from "newsprint-ui";

export default function Basic() {
  return (
    <Breadcrumbs current="Under the Wave off Kanagawa">
      <a href="#works">Works</a>
      <a href="#prints">Prints</a>
    </Breadcrumbs>
  );
}
