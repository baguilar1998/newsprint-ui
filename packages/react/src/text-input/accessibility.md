# Text input: accessibility

Last checked on 25 December 2026. Labels, hints and errors come from Field. See `field/accessibility.md` for those.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `text-input.test.tsx` and the file beside it.

| What                                                                       | How                             |
| -------------------------------------------------------------------------- | ------------------------------- |
| Every type is at least 44px high, with the same edge                       | Measured for nine types         |
| The words are at least 16px, so iPhones do not zoom in                     | Computed size                   |
| Focus shows a 3px outline, around the whole box when there is a fixed character | Computed style             |
| A fixed character is not part of the name or the answer                    | Accessible name and value       |
| A click on the fixed character starts typing                               | Focus                           |
| A mistake is marked by a thicker line, not only by colour, and moves nothing | Computed style and position   |
| Every story passes the axe rules, including text contrast                  | Storybook's accessibility check |
| Focus and disabled are easy to tell apart in high contrast mode            | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone, with its own keyboard and its own pickers for dates and files.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- A fixed character is not read out. If people need to know about it, say so in the hint.
- The calendar, the file button's words and the arrows of a number come from the browser. They look and sound different in each
  one, and follow the browser's language, not the page's.
- A placeholder disappears while typing, so it cannot replace a label or a hint.

## To check with VoiceOver

Open the Before story in Safari and press Command and F5.

1. Move to the field. It should say "Username", its value and the hint, without "at".
2. Open Read Only. It should say that the text cannot be edited, or "read only".
3. Open Disabled. It should say "dimmed".
