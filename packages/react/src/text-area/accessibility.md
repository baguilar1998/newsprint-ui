# Text area: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `text-area.test.tsx` and the file beside it, and in
`field.test.tsx`.

| What                                                                                   | How                               |
| -------------------------------------------------------------------------------------- | --------------------------------- |
| It is the browser's own text area, with the name from its label                        | Role and accessible name          |
| In a Field, the error and the hint are its description, and it is required and invalid | Accessible description and states |
| An error that comes while writing becomes part of the description                      | Accessible description            |
| The keyboard reaches it when it is read only, and skips it when it is disabled         | Keyboard                          |
| Long words wrap, also with text twice as large                                         | Measured in a 288px space         |
| Every story passes the axe rules, including text contrast                              | Storybook's accessibility check   |
| Edge, error and disabled state show in high contrast mode                              | Simulated, in Chromium only       |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show what the browser passes on, not what is
  read out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- An error that comes while someone writes is not announced at once. It is read out when they come back to the field.

## To check with VoiceOver

Open the Basic story in Safari and press Command and F5.

1. Press Tab. It should say "Letter to the editor" and "text area", then "We may shorten letters before we print them."
2. Open the Word Count story and write until there are more than 10 words. Move away and back. It should say "invalid" and "Take
   out 1 word", then the hint.
