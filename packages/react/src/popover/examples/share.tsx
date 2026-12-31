import {
  IconButton,
  Popover,
  ShareIcon,
} from "newsprint-ui";
import { useState } from "react";

const story = "https://example.com/after-the-wave";

export default function Share() {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <IconButton
        label="Share this story"
        popoverTarget="share"
      >
        <ShareIcon />
      </IconButton>
      <Popover
        id="share"
        label="Share this story"
        onToggle={() => setCopied(false)}
      >
        <ul>
          <li>
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(story);
                setCopied(true);
              }}
            >
              Copy the link
            </button>
          </li>
          <li>
            <a href={`mailto:?body=${story}`}>Email</a>
          </li>
          <li>
            <a href={`https://wa.me/?text=${story}`}>
              WhatsApp
            </a>
          </li>
        </ul>
        <p role="status">{copied && "Link copied."}</p>
      </Popover>
    </>
  );
}
