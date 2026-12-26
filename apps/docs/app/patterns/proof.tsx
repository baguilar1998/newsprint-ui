import {
  SiteFooter,
  SiteHeader,
  SkipLink,
  StoryLabel,
} from "newsprint-ui";
import type { ReactNode } from "react";

const links = ["Stories", "Works", "Shows", "Search"];

interface ProofProps {
  /** The part of the site this page is in. */
  current: string;
  children: ReactNode;
}

/** The header and footer around every page of the magazine. */
export function Proof({ current, children }: ProofProps) {
  return (
    <>
      <SkipLink />
      <SiteHeader name={<a href="#top">Proof</a>}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link}`}
            aria-current={link === current ? "page" : undefined}
          >
            {link}
          </a>
        ))}
      </SiteHeader>
      <main id="content">{children}</main>
      <SiteFooter
        name="Proof"
        style={{ marginTop: "var(--np-space-24)" }}
      >
        <a href="#about">About</a>
        <a href="#terms">Terms</a>
        <a href="#privacy">Privacy</a>
      </SiteFooter>
    </>
  );
}

const colours = {
  Printmaking: "blue",
  Textiles: "pink",
  Painting: "orange",
  Photography: "stone",
  Books: "green",
  Opinion: "yellow",
};

interface StoryDetailsProps {
  category: keyof typeof colours;
  author: string;
}

export function StoryDetails({
  category,
  author,
}: StoryDetailsProps) {
  return (
    <>
      <StoryLabel block={colours[category]}>{category}</StoryLabel>,
      by {author}
    </>
  );
}
