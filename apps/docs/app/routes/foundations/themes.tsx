import themes from "docs-data:themes";
import { DocPage } from "../../doc-page.tsx";
import Text from "../../foundations/themes.mdx";
import { More } from "../../mdx.tsx";
import { ThemeMaker } from "../../theme-maker/theme-maker.tsx";

const { desktop } = themes.default;

const groups = [
  { name: "Colours", starts: ["--np-light-", "--np-dark-", "--np-color-"] },
  { name: "Type", starts: ["--np-font-", "--np-text-", "--np-weight-", "--np-line-height-", "--np-letter-"] },
  { name: "Space and layout", starts: ["--np-space-", "--np-layout-", "--np-grid-"] },
  { name: "Controls, lines and corners", starts: ["--np-control-", "--np-corner", "--np-focus-", "--np-line-"] },
];

const variables = Object.entries(desktop).filter(([, value]) => value !== "initial");
const groupOf = (name: string) => groups.find(({ starts }) => starts.some((start) => name.startsWith(start)))?.name;

function EveryVariable() {
  return groups.map(({ name }) => (
    <More key={name} title={name}>
      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          {variables
            .filter(([variable]) => groupOf(variable) === name)
            .map(([variable, value]) => (
              <tr key={variable}>
                <th scope="row">
                  <code>{variable}</code>
                </th>
                <td>
                  <code>{value}</code>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </More>
  ));
}

export default function ThemesPage() {
  return <DocPage text={Text} parts={{ EveryVariable, ThemeMaker }} />;
}
