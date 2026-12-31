import {
  Accordion,
  AccordionItem,
  ArticleHeader,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  Field,
  Notice,
  PageSection,
  StoryGrid,
  StoryTeaser,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextArea,
  TextInput,
} from "newsprint-ui";
import { useState } from "react";
import { Proof } from "./proof.tsx";

function AskTheGallery() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="main" onClick={() => setOpen(true)}>
        Ask the gallery
      </Button>
      <Notice variant="success" size="small">
        {sent && "Your question is on its way."}
      </Notice>
      <Dialog
        title="Ask the gallery"
        open={open}
        onClose={close}
        closedby="closerequest"
      >
        <form
          style={{ display: "grid", gap: "var(--np-space-6)" }}
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
            close();
          }}
        >
          <Field label="Your name" required>
            <TextInput name="name" autoComplete="name" />
          </Field>
          <Field
            label="Your question"
            hint="Tell us the day of your visit, if you know it."
            required
          >
            <TextArea name="question" rows={5} />
          </Field>
          <Checkbox name="letter">
            Send me the Sunday letter too
          </Checkbox>
          <DialogActions>
            <Button variant="text" onClick={close}>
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

export default function Exhibition() {
  return (
    <Proof current="Shows">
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
          </TabList>
          <TabPanel value="about">
            <Text>
              Weather is hard to print. It has no edges. These artists
              found ways to cut it into wood anyway, with fine dark
              lines for rain and bare paper for snow.
            </Text>
          </TabPanel>
          <TabPanel value="artists">
            <Text>
              Utagawa Hiroshige, Katsushika Hokusai and nine others.
            </Text>
          </TabPanel>
          <TabPanel value="talks">
            <Text>
              How to print rain, with Marc Oyelaran. Every Thursday in
              January, at 18.30.
            </Text>
          </TabPanel>
        </Tabs>
      </PageSection>
      <PageSection title="On the walls" layout="above">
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
        </StoryGrid>
      </PageSection>
      <PageSection title="Your visit">
        <Accordion>
          <AccordionItem title="Opening hours and tickets" open>
            Tuesday to Sunday, from 10 to 18. Tickets are £8, and free
            on the first Sunday of each month.
          </AccordionItem>
          <AccordionItem title="Getting here" id="getting-here">
            Take bus 506 to Wapping Wharf. It is a six minute walk
            along the water.
          </AccordionItem>
          <AccordionItem title="Access">
            Every room is on the ground floor. There are folding
            stools at the entrance, and large print labels in each
            room.
          </AccordionItem>
        </Accordion>
      </PageSection>
      <PageSection title="Other shows">
        <StoryGrid layout="list">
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
    </Proof>
  );
}
