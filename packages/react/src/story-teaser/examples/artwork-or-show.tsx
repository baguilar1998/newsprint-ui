import { StoryTeaser } from "newsprint-ui";

export default function ArtworkOrShow() {
  return (
    <div
      style={{ display: "grid", gap: "var(--np-space-6)" }}
    >
      <StoryTeaser
        variant="list"
        title={<a href="#weather">Paper Weather</a>}
        details={
          <>
            <p>Harbour Print Room, Bristol</p>
            <p>Until 28 February</p>
          </>
        }
      />
      <StoryTeaser
        variant="list"
        title={
          <a href="#jug">
            <i>Jug and Lime</i>
          </a>
        }
        details={
          <>
            <a href="#ruth">Ruth Abara</a>, 2026
          </>
        }
      />
    </div>
  );
}
