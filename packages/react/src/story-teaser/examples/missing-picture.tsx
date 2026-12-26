import { Button, StoryTeaser } from "newsprint-ui";
import { useState } from "react";
import { tide } from "./art.ts";

export default function MissingPicture() {
  const [isLost, setIsLost] = useState(false);
  return (
    <>
      <StoryTeaser
        title={<a href="#tide">High tide</a>}
        picture={
          <img
            {...tide}
            src={isLost ? "data:," : tide.src}
            alt=""
          />
        }
        details="Printmaking, by Ines Calloway"
        style={{ width: 210 }}
      />
      <Button
        aria-pressed={isLost}
        onClick={() => setIsLost(!isLost)}
      >
        Lose the picture
      </Button>
    </>
  );
}
