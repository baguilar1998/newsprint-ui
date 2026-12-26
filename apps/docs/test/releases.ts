import assert from "node:assert/strict";
import { readChangelog, readChangeset } from "../read-releases.ts";

const repo = "https://github.com/baguilar1998/newsprint-ui";
const me = "[@baguilar1998](https://github.com/baguilar1998)";

/** Written by "changeset version" with the real commits of this repository, then made shorter. */
const changelog = `# newsprint-ui

## 0.2.0

### Minor Changes

- [#12](${repo}/pull/12) [\`0123456\`](${repo}/commit/0123456) Thanks [@ines](https://github.com/ines), ${me}! - Breaking: \`Tag\` is now \`TagList\`. Rename it, as in [#9](${repo}/issues/9).

### Patch Changes

- Fix \`Tabs\`.

  More about it, with a list:

  - one
  - two

## 0.1.0

### Minor Changes

- [\`6e9c848\`](${repo}/commit/6e9c8488210c21693be7501d0b40832e9b7edec9) Thanks ${me}! - Add Accordion and AccordionItem, parts of a page that open and close, several at once or one at a time, also by link. They open and close
  smoothly.

- [#3](${repo}/pull/3) [\`c6be13d\`](${repo}/commit/c6be13dcf4567dfef6f1bf72f10b430eeb850124) Thanks ${me}! - Add Pagination, numbered links or buttons to the pages of a long list, which fits on one row on a phone.
`;

assert.deepEqual(readChangelog(changelog), [
  {
    name: "0.2.0",
    changes: [
      {
        text: "Breaking: `Tag` is now `TagList`. Rename it, as in #9.",
        pull: { number: 12, url: `${repo}/pull/12`, authors: ["ines", "baguilar1998"] },
      },
      { text: "Fix `Tabs`. More about it, with a list: - one - two" },
    ],
  },
  {
    name: "0.1.0",
    changes: [
      {
        text: "Add Accordion and AccordionItem, parts of a page that open and close, several at once or one at a time, also by link. They open and close smoothly.",
      },
      {
        text: "Add Pagination, numbered links or buttons to the pages of a long list, which fits on one row on a phone.",
        pull: { number: 3, url: `${repo}/pull/3`, authors: ["baguilar1998"] },
      },
    ],
  },
]);

assert.equal(
  readChangeset('---\n"newsprint-ui": patch\n---\n\nFix the line\nunder a tab.\n'),
  "Fix the line under a tab.",
);
assert.equal(readChangeset("---\n---\n"), "");
console.log("The Releases page reads the changelog");
