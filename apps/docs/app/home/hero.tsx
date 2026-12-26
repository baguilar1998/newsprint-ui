import { Button, buttonClass, Heading, Text } from "newsprint-ui";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { pathOf } from "../pages.ts";
import { heroScenes } from "./scenes.ts";
import { Wall } from "./wall.tsx";

const secondsPerScene = 4;

function useScenes() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % heroScenes.length), secondsPerScene * 1000);
    return () => clearInterval(timer);
  }, [playing]);

  return { scene: heroScenes[index] ?? {}, playing, toggle: () => setPlaying(!playing) };
}

export function Hero() {
  const { scene, playing, toggle } = useScenes();
  return (
    <header className="hero">
      <Heading level={1}>Build sites for stories and art</Heading>
      <div className="hero-side">
        <Text size="large">
          Newsprint UI is a set of React components for museums, magazines and blogs. Big type, plain walls, and colour
          that comes from the work.
        </Text>
        <div className="hero-links">
          <Link className={buttonClass({ variant: "main" })} to="/start">
            Get started
          </Link>
          <Link className={buttonClass()} to={pathOf("button")}>
            See the components
          </Link>
        </div>
      </div>
      <div className="canvas hero-canvas" data-np-scheme="light">
        <Wall scene={scene} width={1200} height={600} />
        <div className="canvas-work">
          <Button onClick={toggle}>{playing ? "Pause" : "Play"}</Button>
        </div>
      </div>
    </header>
  );
}
