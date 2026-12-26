import { SiteHeader } from "newsprint-ui";

export default function LogoExample() {
  return (
    <SiteHeader
      label="Main, with a logo"
      name={
        <a href="#front">
          <svg
            role="img"
            aria-label="Proof"
            viewBox="0 0 44 44"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M0 0h44v44H0zM13 9v26h7v-9h4a8.5 8.5 0 0 0 0-17z"
            />
          </svg>
        </a>
      }
    >
      <a href="#stories">Stories</a>
      <a href="#works">Works</a>
      <a href="#shows">Shows</a>
    </SiteHeader>
  );
}
