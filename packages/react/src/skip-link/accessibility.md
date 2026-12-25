# Skip link: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `skip-link.test.tsx` and the file beside it.

| What                                                                          | How                             |
| ----------------------------------------------------------------------------- | ------------------------------- |
| Tab reaches it first. It shows above everything, and hides again afterwards    | Real key presses                |
| Enter moves focus to the content, and the next Tab goes on from there          | Real key presses                |
| Focus has a 3px outline with a 3px gap                                         | Measured after a key press      |
| 44px high and wide, even with one letter                                       | Measured                        |
| Long words stay on the screen and nothing scrolls sideways, also at 200% text  | Measured                        |
| Every story passes the axe rules, including text contrast                      | Storybook's accessibility check |
| It has a visible edge in high contrast mode                                    | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone with a keyboard.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- In Safari on a Mac, Tab skips links unless the reader holds Option or has changed the setting. This is how Safari works.
- The target needs `tabIndex={-1}`. Without it, the page scrolls but some browsers leave the focus behind.

## To check with VoiceOver

Open the Press Tab To See It story in Safari, in its own tab, and press Command and F5.

1. Press Option and Tab. It should say "Skip to content, link", and the link should appear.
2. Press Return. It should move to "The story starts here."
