import { Figure } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="pink"
      style={{ padding: "var(--np-space-4)" }}
    >
      <Figure
        caption="Four squares cut from one sheet."
        credit={<a href="#tomas">Tomas Adeyemi</a>}
      >
        <svg
          viewBox="0 0 320 120"
          role="img"
          aria-label="Four black and white squares in a row."
        >
          <rect width="320" height="120" fill="#fff" />
          <path d="M20 28h64v64H20zM164 28h64v64h-64z" />
          <path
            d="M92 28h64v64H92zM236 28h64v64h-64z"
            fill="#cdcdc6"
          />
        </svg>
      </Figure>
    </div>
  );
}
