import { buttonClass } from "newsprint-ui";
import { Link } from "react-router";
import { Title } from "../mdx.tsx";
import { pathOf } from "../pages.ts";
import { Canvas } from "../print.tsx";

const shapes = (
  <>
    <rect x="90" y="110" width="250" height="330" data-np-block="blue" />
    <rect x="420" y="110" width="250" height="330" className="outline" strokeDasharray="34 22" />
    <rect x="750" y="110" width="360" height="330" data-np-block="orange" />
    <path d="M750 440a180 180 0 0 1 360 0z" />
    <path d="M205 0h12v110h-12zM924 0h12v110h-12zM539 0h12v60h-12z" />
  </>
);

export default function NotFoundPage() {
  return (
    <article className="page">
      <Title summary="Nothing hangs at this address. It may have moved, or the link may have a mistake in it.">
        Page not found
      </Title>
      <figure className="poster">
        <Canvas print={{ shapes }} viewBox="0 0 1200 600" />
        <figcaption>One picture is missing. Press / to search for it.</figcaption>
      </figure>
      <p className="links-row">
        <Link className={buttonClass({ variant: "main" })} to="/">
          Go to the home page
        </Link>
        <Link className={buttonClass()} to={pathOf("button")}>
          See the components
        </Link>
      </p>
    </article>
  );
}
