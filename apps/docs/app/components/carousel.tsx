import docs from "docs-of:carousel";
import { Carousel, Figure } from "newsprint-ui";
import { ComponentPage } from "../component-page.tsx";
import type { Prints } from "../print.tsx";

const prints: Prints = {
  poster: {
    stacked: true,
    shapes: (
      <>
        <rect width="1200" height="10" />
        <path d="M150 10h6v40h-6zM470 10h6v40h-6zM1060 10h6v40h-6z" />
        <rect x="0" y="50" width="250" height="150" data-np-block="teal" />
        <rect x="280" y="50" width="380" height="150" data-np-block="yellow" />
        <rect x="690" y="50" width="130" height="150" />
        <rect x="850" y="50" width="350" height="150" data-np-block="pink" />
        <circle cx="470" cy="125" r="50" data-np-block="orange" />
        <path d="M850 200l175-110 175 110z" />
        <circle cx="755" cy="125" r="38" className="paper" />
      </>
    ),
  },
  views: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <rect x="-420" width="1240" height="5" />
        <rect x="520" y="5" width="70" height="38" data-np-block="green" />
        <rect x="605" y="5" width="40" height="38" />
        <rect x="660" y="5" width="60" height="38" data-np-block="orange" />
        <rect x="735" y="5" width="85" height="38" data-np-block="blue" />
      </>
    ),
  },
  works: {
    stacked: true,
    wide: "full",
    shapes: (
      <>
        <circle cx="560" cy="24" r="20" data-np-block="pink" />
        <circle cx="615" cy="24" r="20" />
        <circle cx="670" cy="24" r="20" data-np-block="yellow" />
        <circle cx="725" cy="24" r="20" data-np-block="teal" />
        <circle cx="780" cy="24" r="20" data-np-block="orange" />
      </>
    ),
  },
  one: {
    stacked: true,
    shapes: (
      <>
        <rect width="130" height="70" data-np-block="sand" />
        <rect x="135" width="130" height="70" />
        <rect x="270" width="130" height="70" data-np-block="sand" />
        <circle cx="200" cy="35" r="22" data-np-block="yellow" />
      </>
    ),
  },
  quotes: {
    stacked: true,
    shapes: (
      <>
        <path d="M60 20h110v60l-40 50V80H60z" data-np-block="blue" />
        <path d="M230 20h110v60l-40 50V80h-70z" />
      </>
    ),
  },
};

const pictures = [
  { src: "/pictures/wave.jpg", caption: "Under the Wave off Kanagawa, about 1831." },
  { src: "/pictures/staircase.jpg", caption: "A stair in Chartres, 1852." },
  { src: "/pictures/horse-fair.jpg", caption: "The Horse Fair, 1852 to 1855." },
  { src: "/pictures/bouquet.jpg", caption: "A bouquet." },
];

function LargeCarousel() {
  return (
    <Carousel label="Pictures from the collection" layout="one" style={{ width: "min(100%, 28rem)" }}>
      {pictures.map(({ src, caption }) => (
        <Figure key={src} caption={caption}>
          <img src={src} alt="" />
        </Figure>
      ))}
    </Carousel>
  );
}

const sample = (
  <Carousel label="Two pictures" layout="one" style={{ width: "16rem", maxWidth: "90%", marginInline: "auto" }}>
    <Figure caption="Horses on their way to market.">
      <img src="/pictures/horse-fair.jpg" alt="" />
    </Figure>
    <Figure caption="A stair in Chartres.">
      <img src="/pictures/staircase.jpg" alt="" />
    </Figure>
  </Carousel>
);

export default function CarouselPage() {
  return <ComponentPage docs={docs} prints={prints} sample={sample} parts={{ LargeCarousel }} />;
}
