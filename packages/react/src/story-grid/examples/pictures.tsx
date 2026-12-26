import {
  PageSection,
  StoryGrid,
  StoryTeaser,
} from "newsprint-ui";
import { hills, quilt, stair } from "./art.ts";

export default function Pictures() {
  return (
    <PageSection title="New stories" layout="above">
      <StoryGrid>
        <StoryTeaser
          picture={<img {...quilt} alt="" />}
          title={<a href="#quilt">Cut, fold, stitch</a>}
          details="By Tomas Adeyemi"
        />
        <StoryTeaser
          picture={<img {...hills} alt="" />}
          title={<a href="#hills">Two hills at dusk</a>}
          details="By Hanna Lindqvist"
        />
        <StoryTeaser
          picture={<img {...stair} alt="" />}
          title={<a href="#stair">A crooked stair</a>}
          details="By Marc Oyelaran"
        />
      </StoryGrid>
    </PageSection>
  );
}
