# Icons: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit. The tests are in `icons.test.tsx`.

| What                                                                     | How                             |
| ------------------------------------------------------------------------ | ------------------------------- |
| Every icon is hidden from screen readers until it has a name             | Accessible role and attribute   |
| With `aria-label` or `aria-labelledby` it is an image with that name     | Accessible role and name        |
| An icon adds nothing to the name of the button it is in                  | Accessible name                 |
| It has the colour of the text around it                                  | Measured in a main button       |
| It grows with the text, also with text twice as large                    | Measured                        |
| Every drawing stays inside its 24px grid, so nothing is cut off          | Measured                        |
| Every story passes the axe rules                                         | Storybook's accessibility check |

High contrast mode is tested with an icon in an icon button, simulated, in Chromium only.

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- Windows high contrast mode on a real Windows computer.
- Whether readers understand each icon without a word.

## Known limits

- An icon with a name inside a button adds its name to the button's. Leave the name out there.
- Icons are not mirrored in languages written from right to left. Pagination and the calendar of a date turn their own arrows.

## To check with VoiceOver

Open the In A Button story in Safari and press Command and F5.

1. Move to the button with Control, Option and Right arrow. It should say "Share, button", and nothing about an image.
2. Open the Alone story. After "Audio guide" it should say "Included, image".
