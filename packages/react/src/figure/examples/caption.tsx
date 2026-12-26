import { Figure } from "newsprint-ui";

export default function Caption() {
  return (
    <Figure
      caption={
        <>
          <i>Two Boats</i>, a linocut in four colours.
        </>
      }
      credit="Ruth Abara for Proof"
    >
      <svg
        viewBox="0 0 320 160"
        role="img"
        aria-label="Two dark boats on green water, under a low orange sun."
      >
        <rect width="320" height="160" fill="#f6d55c" />
        <circle cx="236" cy="100" r="44" fill="#f3a36d" />
        <rect
          y="100"
          width="320"
          height="60"
          fill="#a2d3c9"
        />
        <path d="M24 92h112l-22 28H46zM190 116h84l-16 22h-52z" />
        <path d="M76 24v60H38zM228 66v44h28z" fill="#fff" />
      </svg>
    </Figure>
  );
}
