import { ArtworkLabel, Button } from "newsprint-ui";

export default function Actions() {
  return (
    <ArtworkLabel
      level={3}
      title="Bouquet of Flowers"
      artist="Odilon Redon"
      actions={
        <>
          <Button variant="main">Save</Button>
          <Button>Share</Button>
        </>
      }
    />
  );
}
