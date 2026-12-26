import { Button, buttonClass, Heading, IconButton, SearchIcon, SiteHeader, StoryTeaser, Text } from "newsprint-ui";
import { type CSSProperties, useState } from "react";
import { Link } from "react-router";
import { componentPages, guidePages } from "../pages.ts";

const start = 46;

const facts = [
  { number: componentPages.length, words: "components, made for reading, looking and visiting" },
  { number: guidePages.length, words: "guides, for Next.js, React Router, Vite and Astro" },
  { number: 0, words: "gradients, rounded cards or rocket emoji" },
  { number: 0, words: "sponsors, so nobody told us to make the logo bigger" },
];

/** What a museum gets from a kit for apps. It breaks our own rules on purpose, so it has its own styles. */
function AppPage() {
  return (
    <div className="app-page">
      <div className="app-bar">
        <b>◆ weatherly</b>
        <span>Product</span>
        <span>Pricing</span>
        <span>Log in</span>
      </div>
      <div className="app-hero">
        <span className="app-badge">✨ Now with rain</span>
        <p className="app-title">Unlock seamless weather experiences</p>
        <p>The all-in-one platform for modern umbrellas. Sixty prints, zero friction.</p>
        <div className="app-buttons">
          <span>Get started free →</span>
          <span>Book a demo</span>
        </div>
      </div>
      <div className="app-cards">
        {["⚡ Blazing fast wind", "🚀 Clouds that scale", "🔒 Secure drizzle"].map((words) => (
          <div key={words}>{words}</div>
        ))}
      </div>
    </div>
  );
}

function StoryPage() {
  return (
    <div className="story-page">
      <SiteHeader
        label="Example"
        name={<a href="#story">Harbour Print Room</a>}
        actions={
          <IconButton label="Search" variant="text">
            <SearchIcon />
          </IconButton>
        }
      >
        <a href="#story" aria-current="page">
          Shows
        </a>
        <a href="#story">Visit</a>
      </SiteHeader>
      <StoryTeaser
        variant="lead"
        level={3}
        block="teal"
        title={<a href="#story">Paper Weather</a>}
        picture={<img src="/pictures/rain-bridge.jpg" width={823} height={1200} alt="" loading="lazy" />}
        summary="Rain, wind and one very large wave, in sixty prints."
        details="Until 28 February"
      >
        <Button variant="main">Book a ticket</Button>
      </StoryTeaser>
    </div>
  );
}

export function NotAnApp() {
  const [line, setLine] = useState(start);
  return (
    <section className="not-an-app" aria-labelledby="not-an-app">
      <Heading id="not-an-app" size="display">
        Your story is not an app
      </Heading>
      <Text size="large">
        So it should not look like one. This is the same show, made twice. Drag the line to see it with Newsprint UI.
      </Text>
      <div className="compare" style={{ "--line": line / 100 } as CSSProperties}>
        <div inert>
          <AppPage />
        </div>
        <div inert className="compare-story">
          <StoryPage />
        </div>
        <input
          type="range"
          data-np-block="yellow"
          aria-label="How much of the app you see"
          aria-valuetext={`${line}% app, ${100 - line}% Newsprint UI`}
          value={line}
          onChange={(event) => setLine(event.target.valueAsNumber)}
        />
      </div>
      <ul className="facts">
        {facts.map(({ number, words }) => (
          <li key={words} className="fact">
            <span className="fact-number">{number}</span> {words}
          </li>
        ))}
      </ul>
      <div className="stack">
        <Text>It is early work, and not on npm yet. You could be the first to make something with it.</Text>
        <div className="hero-links">
          <Link className={buttonClass({ variant: "main" })} to="/start">
            Get started
          </Link>
          <a className={buttonClass()} href="https://github.com/baguilar1998/newsprint-ui">
            See the code on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
