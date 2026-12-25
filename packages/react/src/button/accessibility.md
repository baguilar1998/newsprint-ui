# Button: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `button.test.tsx` and the two files beside it.

| What                                                                                      | How                             |
| ----------------------------------------------------------------------------------------- | ------------------------------- |
| Tab reaches it. Enter and Space each click once                                           | Real key presses                |
| Focus has a 3px outline with a 3px gap                                                    | Measured after a key press      |
| Tab skips a disabled button, and a click on it does nothing                               | Real key presses                |
| While loading it keeps focus, and ignores Enter, Space, clicks, and Enter in a form field | Real key presses                |
| While loading, its name and a status message both change to the loading text              | Accessible name and status text |
| Selected buttons are announced as pressed                                                 | Accessible role and state       |
| 44px high and wide, even with one letter                                                  | Measured                        |
| Long words wrap, also with text twice as large                                            | Measured in a 320px space       |
| A text button is always underlined, 44px high, and never narrower than its words          | Measured                        |
| A selected text button has a 3px underline, also in high contrast mode                    | Measured                        |
| Every story passes the axe rules, including text contrast                                 | Storybook's accessibility check |
| Text contrast of every theme colour is at least 4.5:1, and focus at least 3:1             | Calculated from the tokens      |
| Edges, focus, selected and disabled show in high contrast mode                            | Simulated, in Chromium only     |
| No hover line stays after a tap, and nothing moves with reduced motion                    | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Voice control.
- Languages written from right to left.

## Known limits

- In Safari on a Mac, Tab skips buttons unless the reader holds Option or has changed the setting. This is how Safari works.
- Some screen readers may read the loading text twice: once as the button's new name, and once as the status message.
- On a block of colour, disabled words have the same colour as other words. A disabled text button there has only the missing
  underline to show it. Screen readers still hear that it is dimmed.

## To check with VoiceOver

Open the Loading story in Safari and press Command and F5.

1. Move to Subscribe with Control, Option and Right arrow. It should say "Subscribe, button".
2. Press Control, Option and Space. It should say "Subscribing…", and stay on the button.
3. Open the Selected story and press Save twice. It should say that it is selected, or pressed, and then that it is not.
4. Open the Disabled story. It should say "Sold out, dimmed, button".
5. Open the Text Only story and move to Cancel. It should say "Cancel, button", not "link".
