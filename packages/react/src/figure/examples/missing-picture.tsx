import { Button, Figure, Text } from "newsprint-ui";
import { useState } from "react";

const drawing = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="640" height="160">
    <path fill="#efb25c" d="M0 0h320v80H0z"/>
    <path d="M50 20h50v60H50zM220 20h50v60h-50z"/>
  </svg>`,
)}`;

export default function MissingPicture() {
  const [isLost, setIsLost] = useState(false);
  return (
    <div
      style={{ display: "grid", gap: "var(--np-space-4)" }}
    >
      <Figure caption="Two doors, side by side.">
        <img
          src={isLost ? "data:," : drawing}
          alt="Two black doors in an amber wall."
          width={640}
          height={160}
        />
      </Figure>
      <Text>Nobody lives here now.</Text>
      <Button
        aria-pressed={isLost}
        onClick={() => setIsLost(!isLost)}
        style={{ justifySelf: "start" }}
      >
        Lose the picture
      </Button>
    </div>
  );
}
