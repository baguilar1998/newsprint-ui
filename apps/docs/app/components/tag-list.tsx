import docs from "docs-of:tag-list";
import { TagList, TextLink } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    shapes: (
      <>
        <rect x="500" y="40" width="280" height="110" data-np-block="pink" />
        <rect x="800" y="40" width="130" height="110" />
        <rect x="950" y="40" width="250" height="110" data-np-block="blue" />
        <rect x="500" y="170" width="160" height="110" data-np-block="yellow" />
        <rect x="680" y="170" width="360" height="110" data-np-block="green" />
        <rect x="1060" y="170" width="140" height="110" data-np-block="sand" />
        <rect x="960" y="300" width="240" height="110" data-np-block="orange" />
      </>
    ),
  },
  topics: {
    shapes: (
      <>
        <rect y="40" width="400" height="8" />
        <rect x="35" y="48" width="60" height="130" data-np-block="orange" />
        <rect x="120" y="48" width="100" height="80" data-np-block="yellow" />
        <rect x="245" y="48" width="45" height="160" data-np-block="teal" />
        <rect x="315" y="48" width="55" height="105" data-np-block="pink" />
      </>
    ),
  },
  filters: {
    shapes: (
      <>
        <circle cx="80" cy="120" r="50" />
        <circle cx="205" cy="120" r="45" className="outline" />
        <circle cx="325" cy="120" r="45" className="outline" />
        <path d="M0 200h400v40H0z" data-np-block="lime" />
      </>
    ),
  },
  words: {
    shapes: (
      <>
        <path d="M30 40h110v90a55 55 0 0 1-110 0z" data-np-block="stone" />
        <path d="M145 40h110v90a55 55 0 0 1-110 0z" data-np-block="pink" />
        <path d="M260 40h110v90a55 55 0 0 1-110 0z" data-np-block="amber" />
      </>
    ),
  },
};

const tags = ["Hokusai", "Quilts", "Seaweed", "Posters", "Blue"];

function LargeTagList() {
  return (
    <TagList aria-label="Example topics">
      {tags.map((tag) => (
        <TextLink key={tag} href="#options">
          {tag}
        </TextLink>
      ))}
    </TagList>
  );
}

const sample = (
  <TagList aria-label="Topics">
    <TextLink href="#sample">Quilts</TextLink>
    <TextLink href="#sample">Japan</TextLink>
  </TagList>
);

export default function TagListPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeTagList }} />;
}
