import {
  Accordion,
  AccordionItem,
  ArticleHeader,
  ArticleText,
  ArtworkFacts,
  ArtworkLabel,
  Breadcrumbs,
  Byline,
  Fact,
  Figure,
  PageSection,
  PullQuote,
  SiteFooter,
  SiteHeader,
  StoryGrid,
  StoryLabel,
  StoryTeaser,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "newsprint-ui";
import { WriteDialog } from "./write-dialog";

const picture =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Cpath fill='%23a9c8f7' d='M0 0h300v200H0z'/%3E%3C/svg%3E";

export function Magazine() {
  return (
    <div data-testid="magazine">
      <SiteHeader name={<a href="#front">Proof</a>} label="Magazine">
        <a href="#stories" aria-current="page">
          Stories
        </a>
        <a href="#works">Works</a>
      </SiteHeader>
      <Breadcrumbs current="The blue that came from Berlin">
        <a href="#printmaking">Printmaking</a>
      </Breadcrumbs>
      <ArticleHeader title="The blue that came from Berlin" summary="Its colour began as an accident." block="blue" />
      <ArticleText
        aside={
          <Byline authors={["Ines Calloway", "Marc Oyelaran"]} date="18 December 2026">
            <StoryLabel block="blue">Printmaking</StoryLabel>
          </Byline>
        }
      >
        <p>Look at the wave for long enough and you stop seeing water.</p>
        <PullQuote block="blue">The blue is what made the distance possible.</PullQuote>
        <Figure caption="A blue sheet." credit="Drawn for this example">
          <img src={picture} width={300} height={200} alt="A plain blue sheet." />
        </Figure>
        <Figure caption="This picture does not load.">
          <img src="/not-there.jpg" width={300} height={200} alt="A sheet that is not there." />
        </Figure>
      </ArticleText>
      <ArtworkLabel title="Blue sheet" artist="Ines Calloway" level={2}>
        <p>One colour, and nothing else.</p>
      </ArtworkLabel>
      <PageSection title="Details">
        <ArtworkFacts>
          <Fact name="Date">2026</Fact>
          <Fact name="Size">{null}</Fact>
        </ArtworkFacts>
      </PageSection>
      <PageSection title="The artist">
        <Tabs defaultValue="works">
          <TabList label="Ines Calloway">
            <Tab value="works">Works</Tab>
            <Tab value="shows">Shows</Tab>
          </TabList>
          <TabPanel value="works">Forty prints.</TabPanel>
          <TabPanel value="shows">Three shows this year.</TabPanel>
        </Tabs>
      </PageSection>
      <PageSection title="Your visit">
        <Accordion oneAtATime>
          <AccordionItem title="Tickets" open>
            Free on Sundays.
          </AccordionItem>
          <AccordionItem title="Getting here" id="getting-here">
            Take tram 4.
          </AccordionItem>
        </Accordion>
        <WriteDialog />
      </PageSection>
      <PageSection title="More stories" layout="above">
        <StoryGrid>
          <StoryTeaser title={<a href="#quilt">Cut, fold, stitch, repeat</a>} details="By Tomas Adeyemi" />
        </StoryGrid>
      </PageSection>
      <SiteFooter name="Proof" label="Magazine footer">
        <a href="#about">About</a>
      </SiteFooter>
    </div>
  );
}
