import { Breadcrumbs } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div data-np-block="blue" style={{ padding: 16 }}>
      <Breadcrumbs
        label="Path to this story"
        current="After the wave"
      >
        <a href="#stories">Stories</a>
        <a href="#printmaking">Printmaking</a>
      </Breadcrumbs>
    </div>
  );
}
