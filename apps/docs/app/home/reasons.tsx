import { Button, CheckIcon, Field, Heading, TagList, Text, TextInput, TextLink } from "newsprint-ui";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { CodeBlock } from "../mdx.tsx";
import { reasonScenes } from "./scenes.ts";
import { ThemeSwitch } from "./theme-switch.tsx";
import { type Scene, Wall } from "./wall.tsx";

interface Reason {
  scene: Scene;
  title: string;
  text: string;
  live: ReactNode;
}

const checks = [
  "Chromium, Firefox and WebKit, the engine of Safari",
  "Light and dark",
  "Installed in Next.js, React Router, Vite and Astro",
];

const reasons: Reason[] = [
  {
    scene: reasonScenes.publish,
    title: "Made for publishing",
    text: "It starts from headlines, topics, letters and forms, not from dashboards. The type is large and good to read.",
    live: (
      <div className="stack">
        <Heading level={3} size="heading">
          <a href="#not-an-app">The blue that came from Berlin</a>
        </Heading>
        <Text size="base" tone="soft">
          Ines Calloway, 18 December
        </Text>
        <TagList aria-label="Topics">
          <TextLink href="#not-an-app">Hokusai</TextLink>
          <TextLink href="#not-an-app">Pigments</TextLink>
          <TextLink href="#not-an-app">Japan</TextLink>
        </TagList>
      </div>
    ),
  },
  {
    scene: reasonScenes.plain,
    title: "Nothing underneath",
    text: "Plain CSS on the browser’s own buttons, fields and lists. No Tailwind, and no other component library to learn first.",
    live: (
      <div className="stack">
        <CodeBlock>
          <code>{'<Button variant="main" hover="line">\n  Subscribe\n</Button>'}</code>
        </CodeBlock>
        <div>
          <Button variant="main" hover="line">
            Subscribe
          </Button>
        </div>
      </div>
    ),
  },
  {
    scene: reasonScenes.theme,
    title: "It takes your look",
    text: "A theme is one short CSS file with your fonts and colours. Use it for the whole site, or for one part of a page. Try one.",
    live: <ThemeSwitch />,
  },
  {
    scene: reasonScenes.everyone,
    title: "Ready for every reader",
    text: "Clear focus, large targets and strong contrast come with every part. Labels, hints and errors are tied to their fields, so screen readers can find them.",
    live: (
      <Field label="Your email" hint="One letter, every Sunday." error="Write an email, such as ines@example.com.">
        <TextInput type="email" defaultValue="ines@" autoComplete="off" />
      </Field>
    ),
  },
  {
    scene: reasonScenes.tested,
    title: "Tested before you get it",
    text: "Every component has tests for what it does and how it looks, and they run in real browsers.",
    live: (
      <ul className="checks">
        {checks.map((check) => (
          <li key={check}>
            <CheckIcon /> {check}
          </li>
        ))}
      </ul>
    ),
  },
];

/** The reason in the middle of the screen. */
function useCurrent() {
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [moves, setMoves] = useState(false);

  useEffect(() => {
    setMoves(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setCurrent(items.current.indexOf(entry.target as HTMLLIElement));
      },
      { rootMargin: "-50% 0px" },
    );
    for (const item of items.current) if (item) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return { items, current, moves };
}

export function Reasons() {
  const { items, current, moves } = useCurrent();
  const [first] = reasons;
  return (
    <section className="reasons" aria-labelledby="why">
      <Heading id="why">Why use it</Heading>
      <ol>
        {reasons.map(({ scene, title, text, live }, index) => (
          <li
            key={title}
            ref={(item) => {
              items.current[index] = item;
            }}
          >
            <div className="canvas reason-canvas" data-np-scheme="light">
              <Wall scene={(moves && current < index && reasons[index - 1]?.scene) || scene} width={400} height={400} />
            </div>
            <Heading level={3} size="display">
              {title}
            </Heading>
            <Text size="large">{text}</Text>
            <div className="live">{live}</div>
          </li>
        ))}
      </ol>
      <div className="canvas stage" data-np-scheme="light">
        <Wall scene={reasons[current]?.scene ?? first?.scene ?? {}} width={400} height={400} />
      </div>
    </section>
  );
}
