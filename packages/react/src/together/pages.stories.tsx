import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import apples from "../../../../mockups/shared/pictures/apples.jpg";
import bouquet from "../../../../mockups/shared/pictures/bouquet.jpg";
import cake from "../../../../mockups/shared/pictures/cake.jpg";
import horseFair from "../../../../mockups/shared/pictures/horse-fair.jpg";
import margarita from "../../../../mockups/shared/pictures/margarita.jpg";
import poster from "../../../../mockups/shared/pictures/poster.jpg";
import quilt from "../../../../mockups/shared/pictures/quilt.jpg";
import rainBridge from "../../../../mockups/shared/pictures/rain-bridge.jpg";
import staircase from "../../../../mockups/shared/pictures/staircase.jpg";
import wave from "../../../../mockups/shared/pictures/wave.jpg";
import {
  Accordion,
  AccordionItem,
  ArticleHeader,
  ArticleText,
  ArtworkFacts,
  ArtworkLabel,
  Breadcrumbs,
  Button,
  Byline,
  Checkbox,
  Dialog,
  DialogActions,
  Fact,
  Field,
  Figure,
  Notice,
  PageSection,
  PullQuote,
  SiteFooter,
  SiteHeader,
  SkipLink,
  StoryGrid,
  StoryLabel,
  StoryTeaser,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextArea,
  TextInput,
  TextLink,
} from "../index.ts";

const meta = {
  title: "Together/Pages",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const met = "The Metropolitan Museum of Art";

const picture = (src: string, width: number, height: number, alt = "") => (
  <img src={src} width={width} height={height} alt={alt} />
);

const art = {
  wave: picture(wave, 1600, 1075),
  rain: picture(rainBridge, 1098, 1600),
  poster: picture(poster, 1085, 1490),
  bouquet: picture(bouquet, 1267, 1600),
  quilt: picture(quilt, 1390, 1535),
  cake: picture(cake, 1570, 1090),
  horseFair: picture(horseFair, 1490, 715),
  staircase: picture(staircase, 1084, 1600),
  apples: picture(apples, 1555, 1075),
  margarita: picture(margarita, 1600, 900, "A margarita on ice in a tall glass with a salted rim."),
};

const Header = ({ current }: { current: "Stories" | "Works" | "Shows" }) => (
  <>
    <SkipLink />
    <SiteHeader name={<a href="#front">Proof</a>}>
      {(["Stories", "Works", "Shows", "Search"] as const).map((name) => (
        <a key={name} href={`#${name}`} aria-current={name === current ? "page" : undefined}>
          {name}
        </a>
      ))}
    </SiteHeader>
  </>
);

const Footer = ({ name = "Proof" }) => (
  <SiteFooter name={name} style={{ marginTop: "clamp(var(--np-space-16), 7vw, var(--np-space-24))" }}>
    <a href="#about">About</a>
    <a href="#terms">Terms</a>
    <a href="#privacy">Privacy</a>
  </SiteFooter>
);

const by = (category: string, block: string, author: string) => (
  <>
    <StoryLabel block={block}>{category}</StoryLabel>, by {author}
  </>
);

export const Article: Story = {
  render: () => (
    <>
      <Header current="Stories" />
      <main id="main">
        <ArticleHeader
          title="The blue that came from Berlin"
          summary="Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before."
          block="blue"
        />
        <Figure
          width="full"
          caption="Under the Wave off Kanagawa, about 1830 to 1832."
          credit={`Katsushika Hokusai, ${met}`}
        >
          {picture(
            wave,
            1600,
            1075,
            "A towering blue wave with claws of foam curls over three long boats. Mount Fuji is small in the distance.",
          )}
        </Figure>
        <ArticleText
          aside={
            <Byline
              authors={<a href="#ines">Ines Calloway</a>}
              date={<time dateTime="2026-12-18">18 December 2026</time>}
            >
              <span>
                <StoryLabel block="blue">Printmaking</StoryLabel>, 6 minute read
              </span>
              <span style={{ display: "flex", gap: "var(--np-space-2)", marginTop: "var(--np-space-3)" }}>
                <Button>Save</Button>
                <Button>Share</Button>
              </span>
            </Byline>
          }
        >
          <p>
            Look at the wave for long enough and you stop seeing water. You see blue: a deep, slightly green blue, laid
            down in two or three strengths, with the paper left bare for foam. It is so much a part of the picture that
            it is easy to forget how new it was.
          </p>
          <p>
            The pigment is <a href="#pigment">Prussian blue</a>. It was first made by accident in Berlin, in the early
            years of the eighteenth century, by a colour maker who was trying to produce a red.
          </p>
          <h2>A colour that kept its strength</h2>
          <p>
            Japanese printers already had blues. Dayflower gave a soft, clear tone that light and damp soon spoiled.
            Indigo lasted longer, but it was hard to print in a deep and even layer. The imported pigment did both jobs.
          </p>
          <p>
            Small amounts had reached Japan during the 1700s. By about 1830 the price had fallen far enough for
            publishers of popular prints to use it freely.
          </p>
          <PullQuote block="blue">The blue is what made the distance possible.</PullQuote>
          <p>
            That series was <i>Thirty-six Views of Mount Fuji</i>. The darkest blue sits in the hollow of the wave and
            the lightest runs along its back. Between them is the mountain, tiny and still. The blue is what made the
            distance possible.
          </p>
          <Figure
            caption="Sudden Shower over Shin-Ōhashi Bridge and Atake, 1857. The rain is printed as fine dark lines."
            credit={`Utagawa Hiroshige, ${met}`}
          >
            {picture(
              rainBridge,
              1098,
              1600,
              "People under hats and umbrellas hurry across a wooden bridge in heavy rain.",
            )}
          </Figure>
          <h2>After the wave</h2>
          <p>
            Others followed quickly. Utagawa Hiroshige used the same pigment for rivers, evening skies and rain. No two
            copies fade in quite the same way.
          </p>
        </ArticleText>
        <PageSection title="More stories" layout="above">
          <StoryGrid>
            <StoryTeaser
              title={<a href="#quilt">Cut, fold, stitch, repeat</a>}
              picture={art.quilt}
              details={by("Textiles", "pink", "Tomas Adeyemi")}
            />
            <StoryTeaser
              title={<a href="#horses">Rosa Bonheur goes to market</a>}
              picture={art.horseFair}
              details={by("Painting", "orange", "Hanna Lindqvist")}
            />
            <StoryTeaser
              title={<a href="#stair">A crooked stair in Chartres</a>}
              picture={art.staircase}
              details={by("Photography", "sand", "Marc Oyelaran")}
            />
          </StoryGrid>
        </PageSection>
      </main>
      <Footer />
    </>
  ),
};

export const Artwork: Story = {
  render: () => (
    <>
      <Header current="Works" />
      <main id="main">
        <div style={{ paddingInline: "var(--np-layout-margin)" }}>
          <Breadcrumbs current="Aristide Bruant, at His Cabaret">
            <a href="#works">Works</a>
            <a href="#prints">Prints</a>
          </Breadcrumbs>
        </div>
        <ArtworkLabel
          title="Aristide Bruant, at His Cabaret"
          artist={<a href="#lautrec">Henri de Toulouse-Lautrec</a>}
          artistDetails="French, 1864–1901"
          picture={picture(
            poster,
            1085,
            1490,
            "A man in a black hat, black cape and red scarf, seen from behind, looking left.",
          )}
          actions={
            <>
              <Button variant="main">View larger</Button>
              <Button>Save</Button>
            </>
          }
        >
          <p>
            Aristide Bruant sang in his own cabaret in Montmartre, and was known for insulting the customers between
            songs. For the posters he went to his friend Toulouse-Lautrec.
          </p>
          <p>
            Lautrec reduced him to a hat, a cape and a red scarf. The cape is one flat shape that fills almost half the
            sheet. From across a street you would know him at once.
          </p>
        </ArtworkLabel>
        <PageSection title="Details">
          <ArtworkFacts>
            <Fact name="Date">1893</Fact>
            <Fact name="Medium">Lithograph printed in four colours, on machine wove paper</Fact>
            <Fact name="Size">138 × 99 cm</Fact>
            <Fact name="Signed">{null}</Fact>
            <Fact name="Collection">
              <a href="#met">{met}</a>
            </Fact>
            <Fact name="Credit">Harris Brisbane Dick Fund, 1932</Fact>
            <Fact name="Number">32.88.17</Fact>
          </ArtworkFacts>
        </PageSection>
        <PageSection title="Hanging nearby" layout="above">
          <StoryGrid>
            <StoryTeaser
              title={<a href="#wave">Under the Wave off Kanagawa</a>}
              picture={art.wave}
              details="Katsushika Hokusai, about 1830–32"
            />
            <StoryTeaser
              title={<a href="#bouquet">Bouquet of Flowers</a>}
              picture={art.bouquet}
              details="Odilon Redon, about 1900–05"
            />
            <StoryTeaser
              title={<a href="#rain">Sudden Shower over Shin-Ōhashi Bridge</a>}
              picture={art.rain}
              details="Utagawa Hiroshige, 1857"
            />
            <StoryTeaser title={<a href="#apples">Apples</a>} picture={art.apples} details="Paul Cézanne, 1878–79" />
          </StoryGrid>
        </PageSection>
      </main>
      <Footer />
    </>
  ),
};

export const FrontPage: Story = {
  render: () => (
    <>
      <Header current="Stories" />
      <main id="main">
        <StoryTeaser
          variant="lead"
          level={1}
          block="blue"
          title={<a href="#wave">The blue that came from Berlin</a>}
          picture={art.wave}
          summary="Hokusai’s most famous wave is Japanese in every line. Its colour began as an accident in a German workshop, more than a century before."
          details="Printmaking, by Ines Calloway"
        />
        <PageSection title="New stories" layout="above">
          <StoryGrid>
            <StoryTeaser
              title={<a href="#quilt">Cut, fold, stitch, repeat</a>}
              picture={art.quilt}
              details={by("Textiles", "pink", "Tomas Adeyemi")}
            />
            <StoryTeaser
              title={<a href="#horses">Rosa Bonheur goes to market</a>}
              picture={art.horseFair}
              details={by("Painting", "orange", "Hanna Lindqvist")}
            />
            <StoryTeaser
              title={<a href="#stair">A crooked stair in Chartres</a>}
              picture={art.staircase}
              details={by("Photography", "sand", "Marc Oyelaran")}
            />
          </StoryGrid>
        </PageSection>
        <StoryTeaser
          variant="opinion"
          level={2}
          block="yellow"
          title={<a href="#small">Stop apologising for the small painting</a>}
          picture={art.cake}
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
              title={<a href="#number">What the number under a print really tells you</a>}
              details={by("Printmaking", "blue", "Marc Oyelaran")}
            />
            <StoryTeaser
              variant="list"
              title={<a href="#mill">The mill that still weaves by the inch</a>}
              details={by("Textiles", "pink", "Tomas Adeyemi")}
            />
            <StoryTeaser
              variant="list"
              title={<a href="#footnote">Letters: in defence of the footnote</a>}
              details={by("Books", "teal", "our readers")}
            />
            <StoryTeaser
              variant="list"
              title={<a href="#seaweed">The first photobook was about seaweed</a>}
              details={by("Books", "teal", "Ines Calloway")}
            />
          </StoryGrid>
        </PageSection>
      </main>
      <Footer />
    </>
  ),
};

function AskTheGallery() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <>
      <Button variant="main" onClick={() => setOpen(true)}>
        Ask the gallery
      </Button>
      {sent && <Notice style={{ marginTop: "var(--np-space-4)" }}>Your question is on its way.</Notice>}
      <Dialog open={open} onClose={() => setOpen(false)} title="Ask the gallery">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
            setOpen(false);
          }}
          style={{ display: "grid", gap: "var(--np-space-6)" }}
        >
          <Field label="Your name">
            <TextInput name="name" autoComplete="name" />
          </Field>
          <Field label="Your question" hint="Tell us the day of your visit, if you know it." required>
            <TextArea name="question" rows={5} />
          </Field>
          <Checkbox name="letter">Send me the Sunday letter too</Checkbox>
          <DialogActions>
            <Button variant="text" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="main" type="submit">
              Send
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}

export const Exhibition: Story = {
  render: () => (
    <>
      <Header current="Shows" />
      <main id="main">
        <ArticleHeader
          title="Paper Weather"
          summary="Rain, wind and one very large wave, in sixty prints. Harbour Print Room, Bristol, until 28 February."
          block="teal"
        >
          <AskTheGallery />
        </ArticleHeader>
        <PageSection title="The show">
          <Tabs defaultValue="about">
            <TabList label="Paper Weather">
              <Tab value="about">About</Tab>
              <Tab value="artists">Artists</Tab>
              <Tab value="talks">Talks and workshops</Tab>
              <Tab value="press">Press</Tab>
            </TabList>
            <TabPanel value="about">
              <Text>
                Weather is hard to print. It has no edges. These artists found ways to cut it into wood anyway, with
                fine dark lines for rain and bare paper for snow.
              </Text>
            </TabPanel>
            <TabPanel value="artists">
              <Text>
                <TextLink href="#hiroshige">Utagawa Hiroshige</TextLink>,{" "}
                <TextLink href="#hokusai">Katsushika Hokusai</TextLink> and nine others.
              </Text>
            </TabPanel>
            <TabPanel value="talks">
              <Text>How to print rain, with Marc Oyelaran. Every Thursday in January, at 18.30.</Text>
            </TabPanel>
            <TabPanel value="press">
              <Text>Pictures for the press are free to use until the show closes.</Text>
            </TabPanel>
          </Tabs>
        </PageSection>
        <PageSection title="Your visit">
          <Accordion>
            <AccordionItem title="Opening hours and tickets" open>
              Tuesday to Sunday, from 10 to 18. Tickets are £8, and free on the first Sunday of each month.
            </AccordionItem>
            <AccordionItem title="Getting here" id="getting-here">
              Take bus 506 to Wapping Wharf. It is a six minute walk along the water.
            </AccordionItem>
            <AccordionItem title="Access">
              Every room is on the ground floor. There are folding stools at the entrance, and large print labels in
              each room.
            </AccordionItem>
          </Accordion>
        </PageSection>
      </main>
      <Footer />
    </>
  ),
};

export const Recipe: Story = {
  globals: { theme: "bevy" },
  render: () => (
    <div data-np-theme="bevy">
      <SiteHeader name={<a href="#bevy">Bevy</a>}>
        <a href="#recipes" aria-current="page">
          Recipes
        </a>
        <a href="#activity">Activity</a>
        <a href="#search">Search</a>
        <a href="#sign-in">Sign in</a>
      </SiteHeader>
      <main id="main">
        <ArticleHeader
          title="Margarita de la Casa"
          summary="The house pour. Salt optional, joy mandatory."
          block="tequila"
        >
          <Byline authors={<a href="#sol">Sol Reyes</a>}>388 saves</Byline>
        </ArticleHeader>
        <Figure width="full" credit="El Nuevo Doge, CC0">
          {art.margarita}
        </Figure>
        <PageSection title="Method">
          <ol style={{ margin: 0, paddingInlineStart: "1.2em" }}>
            <li>Shake all ingredients with ice.</li>
            <li>Strain over fresh ice in a salt-rimmed glass.</li>
          </ol>
        </PageSection>
        <PageSection title="Details">
          <ArtworkFacts>
            <Fact name="Glass">Rocks</Fact>
            <Fact name="Garnish">Lime wheel and flaky salt</Fact>
            <Fact name="Strength">23% ABV</Fact>
          </ArtworkFacts>
        </PageSection>
        <PageSection title="Try next">
          <StoryGrid layout="list">
            <StoryTeaser
              variant="list"
              title={<a href="#oaxaca">Oaxaca Old Fashioned</a>}
              summary="An old fashioned that went to the desert."
              details={by("Mezcal", "mezcal", "Sol Reyes")}
            />
            <StoryTeaser
              variant="list"
              title={<a href="#plane">Paper Plane</a>}
              summary="Equal parts, no regrets."
              details={by("Whiskey", "whiskey", "Mira Castellano")}
            />
          </StoryGrid>
        </PageSection>
      </main>
      <Footer name="Bevy" />
    </div>
  ),
};
