import {
  ArticleText,
  Figure,
  PullQuote,
} from "newsprint-ui";

export default function PictureAndQuote() {
  return (
    <ArticleText>
      <p>The mountain is tiny and still.</p>
      <Figure caption="A hill in the rain, 2026.">
        <svg
          role="img"
          aria-label="A dark hill under slanting rain"
          viewBox="0 0 320 110"
          data-np-block="blue"
        >
          <path d="M40 110L170 24l130 86z" />
          <path
            d="M40 0L16 60M110 0L86 60M250 0l-24 60M310 0l-24 60"
            stroke="#171717"
            strokeWidth="3"
          />
        </svg>
      </Figure>
      <p>Its foot is hidden by the foam.</p>
      <PullQuote block="blue">
        The blue made the distance.
      </PullQuote>
      <p>The darkest blue sits in the hollow.</p>
    </ArticleText>
  );
}
