import { Button, Popover } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div
      data-np-block="green"
      style={{ padding: "var(--np-space-6)" }}
    >
      <Button popoverTarget="listen">
        Listen to this story
      </Button>
      <Popover id="listen" label="Listen to this story">
        <ul>
          <li>
            <a href="#apple">Apple Podcasts</a>
          </li>
          <li>
            <a href="#spotify">Spotify</a>
          </li>
          <li>
            <a href="#feed">RSS feed</a>
          </li>
        </ul>
      </Popover>
    </div>
  );
}
