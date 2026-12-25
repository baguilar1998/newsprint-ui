# Heading: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `heading.test.tsx`.

| What                                                                         | How                             |
| ---------------------------------------------------------------------------- | ------------------------------- |
| Each level is announced as a heading of that level, also with another size   | Accessible role and level       |
| Tab reaches a headline link, and focus has a 3px outline with a 3px gap      | A real key press, and measured  |
| A headline link has a press area of 46px                                     | Measured                        |
| A text link inside a heading stays underlined and does not cover other words | Measured                        |
| On a phone, all sizes fit with text twice as large, and long words break     | Measured in a narrow space      |
| Every story passes the axe rules, including text contrast                    | Storybook's accessibility check |
| Text contrast of every theme colour is at least 4.5:1, and focus 3:1         | Calculated from the tokens      |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- High contrast mode.
- Languages written from right to left.

## Known limits

- The component cannot see the rest of the page, so it does not warn about a skipped level or a second level 1.
- On a wide screen, lead, display and title follow the width of the screen. They stay the same size at first when the reader zooms
  in, and grow once the window counts as narrow. A larger text size without zoom may not change them there.

## To check with VoiceOver

Open the Every State story in Safari and press Command and F5.

1. Press Control, Option, Command and H to move through the headings. Each should say its words, "heading" and its level.
2. Stop at a headline link. It should also say "link".
