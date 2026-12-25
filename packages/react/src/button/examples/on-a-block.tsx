import { Button } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="blue"
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        padding: 32,
      }}
    >
      <Button variant="main">Read the interview</Button>
      <Button>Save</Button>
    </div>
  );
}
