import { IconButton, ShareIcon } from "newsprint-ui";

export default function Disabled() {
  return (
    <IconButton label="Share this draft" disabled>
      <ShareIcon />
    </IconButton>
  );
}
