import {
  ArticleHeader,
  ArticleText,
  Button,
  Byline,
  Figure,
  PageSection,
  PullQuote,
  StoryGrid,
  StoryLabel,
  StoryTeaser,
} from "newsprint-ui";
import { Proof, StoryDetails } from "./proof.tsx";

const byline = (
  <Byline
    authors={<a href="#ines">Ines Calloway</a>}
    date={<time dateTime="2026-12-18">18 December 2026</time>}
  >
    <span>
      <StoryLabel block="blue">Printmaking</StoryLabel>, 6 minute read
    </span>
    <span
      style={{
        display: "flex",
        gap: "var(--np-space-2)",
        marginTop: "var(--np-space-3)",
      }}
    >
      <Button>Save</Button>
      <Button>Share</Button>
    </span>
  </Byline>
);

export default function Article() {
  return (
    <Proof current="Stories">
      <ArticleHeader
        title="The blue that came from Berlin"
        summary="Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before."
        block="blue"
      />
      <Figure
        width="full"
        caption="Under the Wave off Kanagawa, about 1830 to 1832."
        credit="Katsushika Hokusai, The Metropolitan Museum of Art"
      >
        <img
          src="/pictures/wave.jpg"
          width={1600}
          height={1075}
          alt="A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance."
        />
      </Figure>
      <ArticleText aside={byline}>
        <p>
          Look at the wave for long enough and you stop seeing water.
          You see blue: a deep, slightly green blue, laid down in two
          or three strengths, with the paper left bare for foam. It is
          so much a part of the picture that it is easy to forget how
          new it was.
        </p>
        <p>
          The pigment is <a href="#pigment">Prussian blue</a>. It was
          first made by accident in Berlin, in the early years of the
          eighteenth century, by a colour maker who was trying to
          produce a red. It was stronger than indigo and far cheaper
          than the blue ground from lapis lazuli.
        </p>
        <h2>A colour that kept its strength</h2>
        <p>
          Japanese printers already had blues. Dayflower gave a soft,
          clear tone that light and damp soon spoiled. Indigo lasted
          longer, but it was hard to print in a deep and even layer.
          The imported pigment did both jobs. It held its strength,
          and it could be thinned to a pale wash without turning grey.
        </p>
        <p>
          Small amounts had reached Japan during the 1700s. By about
          1830 the price had fallen far enough for publishers of
          popular prints to use it freely. One of them, Nishimuraya
          Yohachi, built a whole series around it, and gave the job to
          an artist who was then about seventy.
        </p>
        <PullQuote block="blue">
          The blue is what made the distance possible.
        </PullQuote>
        <p>
          That series was <i>Thirty-six Views of Mount Fuji</i>. In{" "}
          <a href="#wave">the Great Wave</a>, as the print is usually
          known, the darkest blue sits in the hollow of the wave and
          the lightest runs along its back. Between them is the
          mountain, tiny and still. The blue is what made the distance
          possible.
        </p>
        <Figure
          caption="Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857. The rain is printed as fine dark lines over a river of graded blue."
          credit="Utagawa Hiroshige, The Metropolitan Museum of Art"
        >
          <img
            src="/pictures/rain-bridge.jpg"
            width={823}
            height={1200}
            alt="People under hats and umbrellas hurry across a wooden bridge in heavy rain."
          />
        </Figure>
        <h2>After the wave</h2>
        <p>
          Others followed quickly. Utagawa Hiroshige used the same
          pigment for rivers, evening skies and rain. His printers
          often wiped the colour across the damp block by hand, so
          that one sheet could hold a whole change of weather. No two
          copies fade in quite the same way.
        </p>
        <p>
          The trade ran the other way too. When these prints reached
          Europe in numbers, later in the century, painters in Paris
          collected them for their flat colour and their cut-off
          views. Few of those painters would have known that the blue
          had set out from their own side of the world.
        </p>
      </ArticleText>
      <PageSection title="More stories" layout="above">
        <StoryGrid>
          <StoryTeaser
            title={<a href="#quilt">Cut, fold, stitch, repeat</a>}
            picture={
              <img
                src="/pictures/quilt.jpg"
                width={1086}
                height={1200}
                alt=""
              />
            }
            details={
              <StoryDetails
                category="Textiles"
                author="Tomas Adeyemi"
              />
            }
          />
          <StoryTeaser
            title={<a href="#horses">Rosa Bonheur goes to market</a>}
            picture={
              <img
                src="/pictures/horse-fair.jpg"
                width={1200}
                height={576}
                alt=""
              />
            }
            details={
              <StoryDetails
                category="Painting"
                author="Hanna Lindqvist"
              />
            }
          />
          <StoryTeaser
            title={<a href="#stair">A crooked stair in Chartres</a>}
            picture={
              <img
                src="/pictures/staircase.jpg"
                width={813}
                height={1200}
                alt=""
              />
            }
            details={
              <StoryDetails
                category="Photography"
                author="Marc Oyelaran"
              />
            }
          />
          <StoryTeaser
            title={
              <a href="#seaweed">
                The first photobook was about seaweed
              </a>
            }
            picture={
              <img
                src="/pictures/algae.jpg"
                width={921}
                height={1200}
                alt=""
              />
            }
            details={
              <StoryDetails category="Books" author="Ines Calloway" />
            }
          />
        </StoryGrid>
      </PageSection>
    </Proof>
  );
}
