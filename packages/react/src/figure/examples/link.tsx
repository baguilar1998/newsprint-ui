import { Figure } from "newsprint-ui";

export default function LinkExample() {
  return (
    <Figure
      caption={
        <>
          One of the prints in{" "}
          <a href="#paper-weather">Paper Weather</a>.
        </>
      }
    >
      <a href="#hill">
        <svg
          viewBox="0 0 320 160"
          role="img"
          aria-label="Rain over a round hill. See the print."
        >
          <rect width="320" height="160" fill="#cdcdc6" />
          <circle
            cx="160"
            cy="190"
            r="110"
            fill="#a3d7b1"
          />
          <path d="M40 0h8L18 90h-8zM120 0h8L98 60h-8zM210 0h8l-30 60h-8zM300 0h8l-30 90h-8z" />
        </svg>
      </a>
    </Figure>
  );
}
