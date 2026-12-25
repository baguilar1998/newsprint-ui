import { textClass } from "newsprint-ui";

export default function Caption() {
  return (
    <figure style={{ margin: 0 }}>
      <svg
        role="img"
        aria-label="A dark hill under a pale sun"
        viewBox="0 0 320 120"
      >
        <circle cx="230" cy="44" r="26" />
        <path d="M0 120L110 30l110 90z" />
      </svg>
      <figcaption
        className={textClass({
          size: "small",
          tone: "soft",
        })}
      >
        Hill and sun, 2026
      </figcaption>
    </figure>
  );
}
