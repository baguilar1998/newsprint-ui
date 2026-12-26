import { ArtworkLabel } from "newsprint-ui";

export default function UnknownArtist() {
  return (
    <ArtworkLabel
      level={3}
      title="Quilt of hexagons"
      artistDetails="American, about 1830"
    >
      <p>The quilter did not sign it.</p>
    </ArtworkLabel>
  );
}
