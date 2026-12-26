import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";
import { useState } from "react";

const shows: Record<string, string> = {
  now: "Paper Weather, until 28 February.",
  next: "Quilts by Lamplight, from March.",
  past: "The Blue Room, in 2025.",
};

export default function OnlyTheChosenPanel() {
  const [tab, setTab] = useState("now");
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabList label="Shows">
        <Tab value="now">Now</Tab>
        <Tab value="next">Next</Tab>
        <Tab value="past">Past</Tab>
      </TabList>
      <TabPanel value={tab}>{shows[tab]}</TabPanel>
    </Tabs>
  );
}
