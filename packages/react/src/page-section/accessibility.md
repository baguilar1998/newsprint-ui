# Page section: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `page-section.test.tsx`.

| What                                                                 | How                             |
| -------------------------------------------------------------------- | ------------------------------- |
| The heading has the level it was given, and looks the same           | Accessible role and level       |
| The heading comes before the content in every layout                 | Measured                        |
| Long words stay on a 320px screen with text twice as large           | Measured                        |
| Every story passes the axe rules, including text contrast            | Storybook's accessibility check |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Languages written from right to left.

## Known limits

- The section has no name of its own, so screen readers list its heading and not a region. Add `aria-labelledby` if a page needs
  the region too. Many regions make a page harder to move through.

## To check with VoiceOver

Open the Beside story in Safari and press Command and F5.

1. Press Control, Option, Command and H. It should say "Shows, heading level 2".
2. Press it again. It should say "Paper Weather, link, heading level 3".
3. Open the Level story. The heading should be level 3.
