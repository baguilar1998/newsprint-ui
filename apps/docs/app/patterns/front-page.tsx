import { PageSection, StoryGrid, StoryTeaser } from "newsprint-ui";
import { Proof, StoryDetails } from "./proof.tsx";

export default function FrontPage() {
  return (
    <Proof current="Stories">
      <h1 className="np-visually-hidden">
        Proof, a magazine about art and print
      </h1>
      <StoryTeaser
        variant="lead"
        level={2}
        block="blue"
        title={<a href="#wave">The blue that came from Berlin</a>}
        picture={
          <img
            src="/pictures/wave.jpg"
            width={1600}
            height={1075}
            alt="A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance."
          />
        }
        summary="Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before."
        details="Printmaking, by Ines Calloway"
      />
      <PageSection title="New stories" layout="above">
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
        </StoryGrid>
      </PageSection>
      <StoryTeaser
        variant="opinion"
        level={2}
        block="yellow"
        title={
          <a href="#small">Stop apologising for the small painting</a>
        }
        picture={
          <img
            src="/pictures/cake.jpg"
            width={1200}
            height={833}
            alt=""
          />
        }
        summary="A picture you can hold in two hands asks for more of your time, not less."
        details="Opinion, by Ruth Abara"
        style={{ marginTop: "var(--np-space-24)" }}
      />
      <PageSection title="Shows">
        <StoryGrid layout="list">
          <StoryTeaser
            variant="list"
            title={<a href="#weather">Paper Weather</a>}
            details="Harbour Print Room, Bristol. Until 28 February"
          />
          <StoryTeaser
            variant="list"
            title={<a href="#frame">Everything but the Frame</a>}
            details="Kiln Street Gallery, Chicago. Until 7 March"
          />
          <StoryTeaser
            variant="list"
            title={<a href="#looms">Slow Looms</a>}
            details="Museum of Work, Norrköping. Opens 16 January"
          />
        </StoryGrid>
      </PageSection>
      <PageSection title="Short reads">
        <StoryGrid layout="list">
          <StoryTeaser
            variant="list"
            title={
              <a href="#number">
                What the number under a print really tells you
              </a>
            }
            details={
              <StoryDetails
                category="Printmaking"
                author="Marc Oyelaran"
              />
            }
          />
          <StoryTeaser
            variant="list"
            title={
              <a href="#mill">
                The mill that still weaves by the inch
              </a>
            }
            details={
              <StoryDetails
                category="Textiles"
                author="Tomas Adeyemi"
              />
            }
          />
          <StoryTeaser
            variant="list"
            title={
              <a href="#footnote">
                Letters: in defence of the footnote
              </a>
            }
            details={
              <StoryDetails category="Books" author="our readers" />
            }
          />
          <StoryTeaser
            variant="list"
            title={
              <a href="#seaweed">
                The first photobook was about seaweed
              </a>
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
