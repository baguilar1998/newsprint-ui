import { Byline } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div data-np-block="orange" style={{ padding: 24 }}>
      <Byline
        authors={<a href="#tomas">Tomas Adeyemi</a>}
        date="11 December 2026"
      >
        <p>8 minute read</p>
      </Byline>
    </div>
  );
}
