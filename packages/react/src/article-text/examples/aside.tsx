import { ArticleText, Byline } from "newsprint-ui";

export default function Aside() {
  return (
    <ArticleText
      aside={
        <Byline
          authors={<a href="#ines">Ines Calloway</a>}
          date="18 December 2026"
        />
      }
    >
      <p>
        Look at the wave for long enough and you stop seeing
        water. You see blue.
      </p>
    </ArticleText>
  );
}
