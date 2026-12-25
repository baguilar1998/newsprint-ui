# Text link: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `text-link.test.tsx` and the two files beside it.

| What                                                                               | How                             |
| ---------------------------------------------------------------------------------- | ------------------------------- |
| Tab reaches it, and Enter follows it once                                          | Real key presses                |
| Focus has a 3px outline, in the block's colour on a block                          | Measured after a key press      |
| It is always underlined, so colour is never the only sign                          | Measured                        |
| A link to a new tab says so in its name, and the words can be replaced             | Accessible name                 |
| Standing alone, it is at least 44px high and wide, even with one letter            | Measured                        |
| Long words wrap with text twice as large                                           | Measured in a 288px space       |
| Every story passes the axe rules, including text contrast                          | Storybook's accessibility check |
| The underline and focus show in high contrast mode                                 | Simulated, in Chromium only     |
| No thicker line stays after a tap                                                  | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Voice control.
- Languages written from right to left.

## Known limits

- A link inside a sentence is as high as its line, not 44px. WCAG allows this for links in text.
- Its focus outline has no gap, so that it does not cover the line above. It can touch a comma or full stop right after it.
- `linkClass()` only changes the look. With a router's own link, write the words about a new tab yourself.
- In Safari on a Mac, Tab skips links unless the reader holds Option or has changed the setting. This is how Safari works.

## To check with VoiceOver

Open the New Tab story in Safari and press Command and F5.

1. Move to Terms with Control, Option and Right arrow. It should say "Terms (opens in a new tab), link".
2. Open the In Text story. The sentence should read without breaks that make it hard to follow, and "Prussian blue" should be a
   link.
3. Press Control, Option and U, and choose Links. Each link should make sense without the words around it.
