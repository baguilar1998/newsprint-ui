import { ArtworkLabel } from "newsprint-ui";

export default function NoPicture() {
  return (
    <ArtworkLabel
      level={3}
      title="Apples"
      artist="Paul Cézanne"
      artistDetails="French, 1839–1906"
    >
      <p>
        He left out the table, the room and the time of day.
      </p>
    </ArtworkLabel>
  );
}
