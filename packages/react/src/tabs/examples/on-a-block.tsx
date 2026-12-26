import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";

export default function OnABlock() {
  return (
    <div data-np-block="blue" style={{ padding: 24 }}>
      <Tabs defaultValue="paper">
        <TabList label="How the print was made">
          <Tab value="paper">Paper</Tab>
          <Tab value="ink">Ink</Tab>
          <Tab value="press">Press</Tab>
        </TabList>
        <TabPanel value="paper">
          Mulberry, made by hand.
        </TabPanel>
        <TabPanel value="ink">
          Prussian blue, in three strengths.
        </TabPanel>
        <TabPanel value="press">
          None. It was rubbed by hand.
        </TabPanel>
      </Tabs>
    </div>
  );
}
