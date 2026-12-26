# ArticleHeader: accessibility

Last checked on 25 December 2026.

## What a screen reader gets

1. The label, as plain words. Its square is not read out.
2. The title, as a heading of level 1. Italics are not read out.
3. The summary, as a paragraph.
4. The details, in the order they were written.

Inside `main`, `article` or `section`, the `<header>` element has no role of its own. Straight in the `body`, it is a "banner", which
means the header of the whole site. Keep it inside `main` or `article`.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `article-header.test.tsx`.

| What                                                                             | How                              |
| -------------------------------------------------------------------------------- | -------------------------------- |
| There is one heading, of level 1, with the title as its name                     | Accessible role, level and name  |
| Label, title, summary and details are in the order that is seen                  | Order in the page                |
| Missing parts leave no element, and empty ones leave no gap                      | Server HTML, and measured        |
| Long German words fit in 288px and 320px, also with text twice as large          | Measured                         |
| Text on a block stays dark in the dark theme                                     | Measured, in both themes         |
| Focus on a plain link shows a 3px outline in a colour that works on the block    | A real key press, and measured   |
| From right to left, the columns turn around                                      | Measured                         |
| Everything is in the server's HTML, and React keeps it                           | Server HTML, then hydrated       |
| Every story passes the axe rules, including text contrast                        | Storybook's accessibility check  |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- High contrast mode. There the block's colour goes away and the words stay, because the colour is only a background.

## Known limits

- The component cannot see the rest of the page, so it does not warn about a second level 1 heading.
- On a wide screen the title follows the width of the window, so it grows late when the reader zooms in. See Heading.
- Safari breaks long words without a hyphen. With its own hyphens on, some words stuck out of the narrow screen.
- Chrome and Firefox add hyphens only when the page has a `lang`. An English word with a capital may still break without one.

## To check with VoiceOver

Open the With Label And Details story in Safari and press Command and F5.

1. Press Control, Option and Right Arrow to go through it. The order should be: Printmaking, the title, the summary, the byline, then
   Save and Share.
2. The title should also say "heading level 1".
3. The square beside Printmaking should not be read out.
4. Press Control, Option, Command and H from the top of the page. It should stop at the title only.
