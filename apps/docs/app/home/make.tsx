import { buttonClass, Field, Heading, Radio, RadioGroup, SiteHeader, StoryTeaser, Text, TextInput } from "newsprint-ui";
import { useState } from "react";
import { Link } from "react-router";
import { Code } from "../mdx.tsx";

const stories = [
  {
    category: "Printmaking",
    headline: "The blue that came from Berlin",
    block: "blue",
    picture: { src: "/pictures/wave.jpg", width: 1600, height: 1075 },
    alt: "A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance.",
  },
  {
    category: "Painting",
    headline: "Apples, and nothing else",
    block: "orange",
    picture: { src: "/pictures/apples.jpg", width: 1200, height: 829 },
    alt: "Two rows of yellow and red apples on a grey cloth, in thick paint.",
  },
  {
    category: "Textiles",
    headline: "Cut, fold, stitch, repeat",
    block: "pink",
    picture: { src: "/pictures/quilt.jpg", width: 1086, height: 1200 },
    alt: "A quilt of small hexagons in many colours, with a dark star in the middle.",
  },
  {
    category: "Photography",
    headline: "A crooked stair in Chartres",
    block: "stone",
    picture: { src: "/pictures/staircase.jpg", width: 813, height: 1200 },
    alt: "An old photograph of a round wooden staircase that leans against a house.",
  },
];

/** Words with signs that mean something in JSX go in as a string. */
const inJsx = (words: string) => (/[{}<>&]/.test(words) ? `{${JSON.stringify(words)}}` : words);

const links = ["Stories", "Works", "Shows"];

const codeFor = (name: string, headline: string, { block, category, picture, alt }: (typeof stories)[number]) =>
  `<SiteHeader name={<a href="/">${inJsx(name)}</a>}>
${links.map((link) => `  <a href="/${link.toLowerCase()}">${link}</a>`).join("\n")}
</SiteHeader>
<StoryTeaser
  variant="lead"
  block="${block}"
  title={<a href="/story">${inJsx(headline)}</a>}
  picture={
    <img
      src="${picture.src}"
      width={${picture.width}}
      height={${picture.height}}
      alt="${alt}"
    />
  }
  details="${category}"
/>`;

export function Make() {
  const [name, setName] = useState("Proof");
  const [chosen, setChosen] = useState(stories[0]!.category);
  const [ownHeadline, setOwnHeadline] = useState<string>();
  const story = stories.find(({ category }) => category === chosen) ?? stories[0]!;
  const headline = ownHeadline ?? story.headline;
  const shownName = name.trim() || "Your name";
  const shownHeadline = headline.trim() || "Your headline";

  return (
    <section className="make" aria-labelledby="make">
      <div className="make-words">
        <Heading id="make" size="display">
          Make a front page
        </Heading>
        <Text size="large">
          Write a headline and choose a story. The page changes as you type, and so does its code.
        </Text>
      </div>
      <div className="make-controls">
        <div className="stack">
          <Field label="Name of your site">
            <TextInput
              value={name}
              maxLength={24}
              autoComplete="off"
              onChange={(event) => setName(event.target.value)}
            />
          </Field>
          <Field label="Headline">
            <TextInput
              value={headline}
              maxLength={60}
              autoComplete="off"
              onChange={(event) => setOwnHeadline(event.target.value)}
            />
          </Field>
        </div>
        <RadioGroup label="Story" value={chosen} onValueChange={setChosen}>
          {stories.map(({ category }) => (
            <Radio key={category} value={category}>
              {category}
            </Radio>
          ))}
        </RadioGroup>
      </div>
      <div className="make-page">
        <SiteHeader label="Example" name={<a href="#make">{shownName}</a>}>
          {links.map((link) => (
            <a key={link} href="#make">
              {link}
            </a>
          ))}
        </SiteHeader>
        <StoryTeaser
          variant="lead"
          level={3}
          block={story.block}
          title={<a href="#make">{shownHeadline}</a>}
          picture={<img {...story.picture} alt={story.alt} loading="lazy" />}
          details={story.category}
        />
      </div>
      <Code>
        <code>{codeFor(shownName, shownHeadline, story)}</code>
      </Code>
      <div className="stack">
        <Text>It is early work, and not on npm yet.</Text>
        <div className="hero-links">
          <Link className={buttonClass({ variant: "main" })} to="/start">
            Get started
          </Link>
          <Link className={buttonClass()} to="/patterns">
            See whole pages
          </Link>
        </div>
      </div>
    </section>
  );
}
