import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";

const parts: [string, string][] = [
  ["Works (40)", "Forty prints, about water."],
  ["Exhibitions", "Porto and Berlin."],
  ["Biography", "Born in Porto."],
  ["Press", "Six interviews."],
  ["Publications", "Two artist’s books."],
  ["Talks", "Every Thursday in January."],
  ["Contact", "Write to the studio."],
];

export default function ManyTabs() {
  return (
    <Tabs defaultValue="Works (40)">
      <TabList label="Ana Ferreira">
        {parts.map(([name]) => (
          <Tab key={name} value={name}>
            {name}
          </Tab>
        ))}
      </TabList>
      {parts.map(([name, words]) => (
        <TabPanel key={name} value={name}>
          {words}
        </TabPanel>
      ))}
    </Tabs>
  );
}
