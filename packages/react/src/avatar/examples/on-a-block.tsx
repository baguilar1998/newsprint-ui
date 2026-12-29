import { Avatar, StoryTeaser } from "newsprint-ui";

export default function OnABlock() {
  return (
    <StoryTeaser
      variant="opinion"
      block="yellow"
      title={<a href="#column">Hang it lower</a>}
      details={
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Avatar name="Ruth Abara" />
          Ruth Abara
        </span>
      }
    />
  );
}
