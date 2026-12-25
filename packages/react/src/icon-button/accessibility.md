# Icon button: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `icon-button.test.tsx` and the two files beside it.

| What                                                                               | How                             |
| ---------------------------------------------------------------------------------- | ------------------------------- |
| Its name is the label, also when the text for the mouse is replaced or left out    | Accessible name                 |
| Tab reaches it. Enter and Space each click once                                    | Real key presses                |
| Focus has a 3px outline with a 3px gap                                             | Measured after a key press      |
| Tab skips a disabled button, and a click on it does nothing                        | Real key presses                |
| Selected buttons are announced as pressed                                          | Accessible role and state       |
| Without a fill, a line across the whole button shows that it is selected           | Measured                        |
| 44px high and wide with the icon in the middle, in both themes                     | Measured                        |
| It grows with the reader's text size, and keeps its size beside long words         | Measured                        |
| A very long label does not make the page scroll sideways                           | Measured                        |
| Every story passes the axe rules                                                   | Storybook's accessibility check |
| Edges, icon, focus, selected and disabled show in high contrast mode               | Simulated, in Chromium only     |
| No hover line stays after a tap                                                    | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Voice control.

## Known limits

- The label shows only when a mouse rests on the button. People who use touch or the keyboard don't see it.
- The label is also the button's `title`. Chromium leaves out the second one, but another browser or screen reader may read it
  twice. If that happens, set `title={undefined}`.
- In Safari on a Mac, Tab skips buttons unless the reader holds Option or has changed the setting. This is how Safari works.

## To check with VoiceOver

Open the Quiet story in Safari and press Command and F5.

1. Move to the button with Control, Option and Right arrow. It should say "Share this story, button".
2. Wait a few seconds. Note whether it says "Share this story" a second time.
3. Open the Selected story and press Control, Option and Space twice. It should say that Visited is not selected, and then that
   it is.
4. Open the Disabled story. It should say "Share this draft, dimmed, button".
