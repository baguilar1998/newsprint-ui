import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";

export default function Disabled() {
  return (
    <Tabs defaultValue="visit">
      <TabList label="Paper Weather">
        <Tab value="visit">Visit</Tab>
        <Tab value="book" disabled>
          Book
        </Tab>
        <Tab value="talks">Talks</Tab>
      </TabList>
      <TabPanel value="visit">
        Open from Tuesday to Sunday.
      </TabPanel>
      <TabPanel value="book">
        Tickets go on sale in May.
      </TabPanel>
      <TabPanel value="talks">
        Every Thursday in January.
      </TabPanel>
    </Tabs>
  );
}
