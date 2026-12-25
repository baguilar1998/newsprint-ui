import { Button } from "newsprint-ui";
import { useState } from "react";

export function ButtonExhibit() {
  const [loading, setLoading] = useState(false);
  const subscribe = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };
  return (
    <section className="exhibit bleed" aria-label="Button, shown large">
      <div className="exhibit-work">
        <Button variant="main" hover="line" loading={loading} loadingText="Thank you" onClick={subscribe}>
          Subscribe
        </Button>
      </div>
      <div className="wall-label">
        <p className="wall-label-title">Button</p>
        <p>2026</p>
        <p>HTML button and plain CSS</p>
        <p className="wall-label-text">Shown much larger than life. Please touch.</p>
      </div>
    </section>
  );
}

const looks = [
  { name: "Newsprint, light", theme: "default", scheme: "light" },
  { name: "Newsprint, dark", theme: "default", scheme: "dark" },
  { name: "Bevy, light", theme: "bevy", scheme: "light" },
  { name: "Bevy, dark", theme: "bevy", scheme: "dark" },
];

export function ButtonSeries() {
  return (
    <ul className="series bleed">
      {looks.map(({ name, theme, scheme }) => (
        <li key={name} data-np-theme={theme} data-np-scheme={scheme}>
          <div className="series-work">
            <Button variant="main">Subscribe</Button>
            <Button>Save</Button>
          </div>
          <p>{name}</p>
        </li>
      ))}
    </ul>
  );
}
