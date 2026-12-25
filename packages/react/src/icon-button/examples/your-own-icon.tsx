import { IconButton } from "newsprint-ui";

export default function YourOwnIcon() {
  return (
    <IconButton label="Play the interview">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M6 4l14 8-14 8z" />
      </svg>
    </IconButton>
  );
}
