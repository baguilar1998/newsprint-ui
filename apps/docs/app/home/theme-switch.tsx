import { Button, Heading, TagList, Text } from "newsprint-ui";
import { useState } from "react";

const themes = [
  { name: "Newsprint", theme: "default", block: "orange" },
  { name: "Bevy", theme: "bevy", block: "blue" },
  { name: "Typewriter", theme: "typewriter", block: "yellow" },
];

export function ThemeSwitch() {
  const [chosen, setChosen] = useState("Newsprint");
  const { theme, block } = themes.find(({ name }) => name === chosen) ?? { theme: "default", block: "orange" };
  return (
    <div>
      <TagList aria-label="Theme">
        {themes.map(({ name }) => (
          <Button key={name} variant="text" aria-pressed={name === chosen} onClick={() => setChosen(name)}>
            {name}
          </Button>
        ))}
      </TagList>
      <div className="sample" data-np-theme={theme} data-np-block={block}>
        <Heading level={3} size="heading">
          Wet Paper
        </Heading>
        <Text size="base">Prints from 1890 to today. Until 28 February.</Text>
        <Button variant="main">Book a ticket</Button>
      </div>
    </div>
  );
}
