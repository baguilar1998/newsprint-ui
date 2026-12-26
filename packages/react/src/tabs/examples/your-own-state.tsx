import {
  Button,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "newsprint-ui";
import { useState } from "react";

export default function YourOwnState() {
  const [tab, setTab] = useState("story");
  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabList label="After the wave">
        <Tab value="story">Story</Tab>
        <Tab value="notes">Notes</Tab>
      </TabList>
      <TabPanel value="story">
        <p>The blue came from Berlin.</p>
        <Button onClick={() => setTab("notes")}>
          See the notes
        </Button>
      </TabPanel>
      <TabPanel value="notes">
        Prussian blue was first made by accident.
      </TabPanel>
    </Tabs>
  );
}
