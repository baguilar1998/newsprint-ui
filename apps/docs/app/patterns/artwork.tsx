import {
  ArtworkFacts,
  ArtworkLabel,
  Breadcrumbs,
  Button,
  Fact,
  PageSection,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";
import { Proof } from "./proof.tsx";

export default function Artwork() {
  return (
    <Proof current="Works">
      <div style={{ paddingInline: "var(--np-layout-margin)" }}>
        <Breadcrumbs current="Aristide Bruant, at His Cabaret">
          <a href="#Works">Works</a>
          <a href="#posters">Posters</a>
        </Breadcrumbs>
      </div>
      <ArtworkLabel
        title="Aristide Bruant, at His Cabaret"
        artist={<a href="#lautrec">Henri de Toulouse-Lautrec</a>}
        artistDetails="French, 1864–1901"
        picture={
          <img
            src="/pictures/poster.jpg"
            width={874}
            height={1200}
            alt="A man in a black hat, black cape and red scarf, seen from behind, looking left."
          />
        }
        actions={
          <>
            <Button variant="main">View larger</Button>
            <Button>Save</Button>
          </>
        }
      >
        <p>
          Aristide Bruant sang in his own cabaret in Montmartre, and
          was known for insulting the customers between songs. For the
          posters he went to his friend Toulouse-Lautrec.
        </p>
        <p>
          Lautrec reduced him to a hat, a cape and a red scarf. The
          cape is one flat shape that fills almost half the sheet, and
          the face is a few quick lines. From across a street you
          would know him at once.
        </p>
      </ArtworkLabel>
      <PageSection title="Details">
        <ArtworkFacts>
          <Fact name="Date">1893</Fact>
          <Fact name="Medium">
            Lithograph printed in four colours, on machine wove paper
          </Fact>
          <Fact name="Size">138 × 99 cm</Fact>
          <Fact name="Collection">
            <a href="#met">The Metropolitan Museum of Art</a>
          </Fact>
          <Fact name="Credit">Harris Brisbane Dick Fund, 1932</Fact>
          <Fact name="Number">32.88.17</Fact>
        </ArtworkFacts>
      </PageSection>
      <PageSection title="Hanging nearby" layout="above">
        <StoryGrid>
          <StoryTeaser
            title={<a href="#wave">Under the Wave off Kanagawa</a>}
            picture={
              <img
                src="/pictures/wave.jpg"
                width={1600}
                height={1075}
                alt=""
              />
            }
            details="Katsushika Hokusai, about 1830–32"
          />
          <StoryTeaser
            title={<a href="#bouquet">Bouquet of Flowers</a>}
            picture={
              <img
                src="/pictures/bouquet.jpg"
                width={950}
                height={1200}
                alt=""
              />
            }
            details="Odilon Redon, about 1900–05"
          />
          <StoryTeaser
            title={
              <a href="#rain">
                Sudden Shower over Shin-Ōhashi Bridge
              </a>
            }
            picture={
              <img
                src="/pictures/rain-bridge.jpg"
                width={823}
                height={1200}
                alt=""
              />
            }
            details="Utagawa Hiroshige, 1857"
          />
          <StoryTeaser
            title={<a href="#apples">Apples</a>}
            picture={
              <img
                src="/pictures/apples.jpg"
                width={1200}
                height={829}
                alt=""
              />
            }
            details="Paul Cézanne, 1878–79"
          />
        </StoryGrid>
      </PageSection>
    </Proof>
  );
}
