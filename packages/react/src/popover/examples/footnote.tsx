import { ArticleText, Footnote } from "newsprint-ui";

export default function Source() {
  return (
    <ArticleText>
      <p>
        The blue was made by accident in Berlin
        <Footnote number={1}>
          Jens Bartoll,{" "}
          <a href="#bartoll">
            <cite>The early use of Prussian blue</cite>
          </a>
          , 2008.
        </Footnote>
        , and in ten years painters had it in Paris.
        <Footnote number={2}>
          Watteau was one of the first.
        </Footnote>
      </p>
    </ArticleText>
  );
}
