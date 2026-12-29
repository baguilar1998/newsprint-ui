import { Button, Separator } from "newsprint-ui";

export default function Actions() {
  return (
    <div
      style={{ display: "flex", gap: "var(--np-space-3)" }}
    >
      <Button>Save</Button>
      <Button>Share</Button>
      <Separator orientation="vertical" />
      <Button variant="text">Remove</Button>
    </div>
  );
}
