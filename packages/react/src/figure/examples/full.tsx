import { Figure } from "newsprint-ui";

export default function Full() {
  return (
    <Figure
      width="full"
      caption="The harbour before the morning boats."
      credit="Marc Oyelaran for Proof"
    >
      <svg
        viewBox="0 0 800 315"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="A pale sun over a flat blue sea, between two dark harbour walls."
      >
        <rect width="800" height="315" fill="#f6b3c4" />
        <circle cx="430" cy="165" r="84" fill="#fff" />
        <rect
          y="185"
          width="800"
          height="130"
          fill="#a9c8f7"
        />
        <path d="M0 110h190l70 205H0zM800 145H640l-48 170h208z" />
      </svg>
    </Figure>
  );
}
