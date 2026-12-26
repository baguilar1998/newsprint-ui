import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";

export default function Start() {
  return (
    <Tabs defaultValue="works">
      <TabList label="Ana Ferreira">
        <Tab value="works">Works</Tab>
        <Tab value="shows">Shows</Tab>
        <Tab value="life">Life</Tab>
      </TabList>
      <TabPanel value="works">
        Forty prints, most of them about water.
      </TabPanel>
      <TabPanel value="shows">
        Two this year, in Porto and Berlin.
      </TabPanel>
      <TabPanel value="life">
        Born in Porto. Trained as a bookbinder.
      </TabPanel>
    </Tabs>
  );
}
