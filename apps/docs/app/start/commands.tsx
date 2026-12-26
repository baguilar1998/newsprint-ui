import { Tab, TabList, TabPanel, Tabs } from "newsprint-ui";
import { Code } from "../mdx.tsx";
import { savedChoice } from "../saved-choice.ts";

const managers = ["npm", "pnpm"] as const;
type Manager = (typeof managers)[number];

const { choose, useChoice } = savedChoice<Manager>(
  "package-manager",
  managers,
);

/** The same commands for each package manager. Choosing one changes every block on every page. */
export function Commands(commands: Record<Manager, string>) {
  return (
    <Tabs
      className="commands"
      value={useChoice() ?? "npm"}
      onValueChange={(value) =>
        choose(managers.find((manager) => manager === value) ?? "npm")
      }
    >
      <TabList label="Package manager">
        {managers.map((manager) => (
          <Tab key={manager} value={manager}>
            {manager}
          </Tab>
        ))}
      </TabList>
      {managers.map((manager) => (
        <TabPanel key={manager} value={manager}>
          <Code file="Terminal">
            <code>{commands[manager]}</code>
          </Code>
        </TabPanel>
      ))}
    </Tabs>
  );
}
