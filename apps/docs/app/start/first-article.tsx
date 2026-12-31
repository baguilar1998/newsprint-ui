import {
  ArticleHeader,
  ArticleText,
  Byline,
  Figure,
  PageSection,
  PullQuote,
  SiteFooter,
  SiteHeader,
  SkipLink,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";

export default function FirstArticle() {
  return (
    <>
      <SkipLink />
      <SiteHeader name={<a href="#top">Proof</a>}>
        <a href="#stories" aria-current="page">
          Stories
        </a>
        <a href="#shows">Shows</a>
      </SiteHeader>
      <main id="content">
        <ArticleHeader
          title="Apples, and nothing else"
          summary="Cézanne left out the table, the room and the time of day."
          block="orange"
        />
        <ArticleText
          aside={
            <Byline authors="Ruth Abara" date="11 December 2026" />
          }
        >
          <p>
            Some pictures begin with a room. This one begins with the
            fruit, and stops there.
          </p>
          <Figure
            caption="Apples, 1878 to 1879."
            credit="Paul Cézanne, The Metropolitan Museum of Art"
          >
            <img
              src="/pictures/apples.jpg"
              width={1200}
              height={829}
              alt="Red and yellow apples on a rough grey-blue surface."
            />
          </Figure>
          <PullQuote block="orange">
            Look long enough, and the apples begin to lean.
          </PullQuote>
          <p>
            There is no plate and no cloth. What is left is weight and
            colour.
          </p>
        </ArticleText>
        <PageSection title="More stories">
          <StoryGrid layout="list">
            <StoryTeaser
              variant="list"
              title={
                <a href="#horses">Rosa Bonheur goes to market</a>
              }
              details="By Hanna Lindqvist"
            />
            <StoryTeaser
              variant="list"
              title={<a href="#stair">A crooked stair in Chartres</a>}
              details="By Marc Oyelaran"
            />
          </StoryGrid>
        </PageSection>
      </main>
      <SiteFooter
        name="Proof"
        style={{ marginTop: "var(--np-space-24)" }}
      >
        <a href="#about">About</a>
        <a href="#privacy">Privacy</a>
      </SiteFooter>
    </>
  );
}
