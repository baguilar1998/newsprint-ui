import {
  Button,
  Byline,
  Field,
  Heading,
  PullQuote,
  StoryGrid,
  StoryLabel,
  StoryTeaser,
  Text,
  TextInput,
} from "newsprint-ui";
import type { SchemeName } from "./theme.ts";

/** One small page with the components that a theme changes most. */
export function Sample({ scheme }: { scheme: SchemeName }) {
  return (
    <section className="maker-sample" aria-label={`Your theme, ${scheme}`} data-np-theme="mine" data-np-scheme={scheme}>
      <div className="maker-part">
        <Heading size="lead">Paper Weather</Heading>
        <Text>Rain, wind and one very large wave, in sixty prints. Until 28 February.</Text>
        <Byline authors="Ines Calloway" date="18 December 2026" />
        <div className="maker-buttons">
          <Button variant="main">Book a ticket</Button>
          <Button>Save</Button>
        </div>
      </div>
      <PullQuote block="">The blue made the distance possible.</PullQuote>
      <div className="maker-part">
        <StoryGrid layout="list">
          <StoryTeaser
            variant="list"
            title={<a href="#sample">A crooked stair in Chartres</a>}
            details={<StoryLabel block="stone">Photography</StoryLabel>}
          />
          <StoryTeaser
            variant="list"
            title={<a href="#sample">Apples, and nothing else</a>}
            details={<StoryLabel block="orange">Painting</StoryLabel>}
          />
        </StoryGrid>
        <Field label="Your email" hint="One letter, every Sunday.">
          <TextInput type="email" autoComplete="off" />
        </Field>
      </div>
    </section>
  );
}
