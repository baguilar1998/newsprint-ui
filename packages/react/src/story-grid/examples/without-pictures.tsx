import {
  PageSection,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";
import { stair } from "./art.ts";

export default function WithoutPictures() {
  return (
    <PageSection title="Short reads" layout="above">
      <StoryGrid>
        <StoryTeaser
          picture={<img {...stair} alt="" />}
          title={<a href="#stair">A crooked stair</a>}
          details="By Marc Oyelaran"
        />
        <StoryTeaser
          title={
            <a href="#footnote">
              In defence of the footnote
            </a>
          }
          details="By our readers"
        />
      </StoryGrid>
    </PageSection>
  );
}
