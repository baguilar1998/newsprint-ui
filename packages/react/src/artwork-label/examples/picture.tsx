import { ArtworkLabel } from "newsprint-ui";

const drawing = `
  <svg xmlns="http://www.w3.org/2000/svg"
    width="900" height="600" viewBox="0 0 9 6">
    <path fill="#a9c8f7" d="M0 0h9v6H0z"/>
    <path fill="#f6d55c" d="M6 1h2v2H6z"/>
    <path fill="#171717" d="M0 4h9v2H0z"/>
    <path fill="#f3a36d" d="M1 4a2 2 0 0 1 4 0z"/>
  </svg>`;

export default function Picture() {
  return (
    <ArtworkLabel
      level={3}
      title="Low sun, Bristol"
      artist={<a href="#ines">Ines Calloway</a>}
      artistDetails="British, born 1988"
      picture={
        <img
          src={`data:image/svg+xml,${encodeURIComponent(drawing)}`}
          width={900}
          height={600}
          alt="A half circle on dark water, and a square sun."
        />
      }
    >
      <p>
        Cut from four sheets of paper. The sun is square, as
        no two people agreed on its shape.
      </p>
    </ArtworkLabel>
  );
}
