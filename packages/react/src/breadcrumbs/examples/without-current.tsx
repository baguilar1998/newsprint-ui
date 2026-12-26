import { Breadcrumbs } from "newsprint-ui";

export default function WithoutCurrent() {
  return (
    <Breadcrumbs label="Path to this section">
      <a href="#stories">Stories</a>
      <a href="#printmaking">Printmaking</a>
    </Breadcrumbs>
  );
}
