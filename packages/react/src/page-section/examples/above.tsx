import {
  PageSection,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";

export default function Above() {
  return (
    <PageSection title="New stories" layout="above">
      <StoryGrid>
        <StoryTeaser
          title={<a href="#stitch">Cut, fold, stitch</a>}
          details="By Tomas Adeyemi"
        />
        <StoryTeaser
          title={<a href="#stair">A crooked stair</a>}
          details="By Marc Oyelaran"
        />
      </StoryGrid>
    </PageSection>
  );
}
