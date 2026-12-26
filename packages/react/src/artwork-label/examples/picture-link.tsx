import { ArtworkLabel } from "newsprint-ui";

const drawing = `
  <svg xmlns="http://www.w3.org/2000/svg"
    width="600" height="400" viewBox="0 0 6 4">
    <path fill="#f6b3c4" d="M0 0h6v4H0z"/>
    <path fill="#171717" d="M1 1h2v2H1z"/>
    <path fill="#a3d7b1" d="M3 1h2v2H3z"/>
  </svg>`;

export default function PictureLink() {
  return (
    <ArtworkLabel
      level={3}
      title="Two squares"
      artist="Tomas Adeyemi"
      picture={
        <a href="#two-squares-large">
          <img
            src={`data:image/svg+xml,${encodeURIComponent(drawing)}`}
            width={600}
            height={400}
            alt="View larger: a black and a green square."
          />
        </a>
      }
    />
  );
}
