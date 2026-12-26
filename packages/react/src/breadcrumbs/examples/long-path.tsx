import { Breadcrumbs } from "newsprint-ui";

export default function LongPath() {
  return (
    <Breadcrumbs
      label="Path to this print"
      current="Under the Wave off Kanagawa"
    >
      <a href="#art">Art</a>
      <a href="#prints">Prints and drawings</a>
      <a href="#japan">Japan</a>
      <a href="#hokusai">Katsushika Hokusai</a>
      <a href="#views">Thirty-six Views of Mount Fuji</a>
    </Breadcrumbs>
  );
}
