# Dialog: accessibility

Last checked on 26 December 2026. This covers Dialog and DialogActions.

## What a screen reader gets

1. A modal dialog, or an alert dialog with `role="alertdialog"`, with the title as its name.
2. Focus on the title, a second level heading.
3. For a question, the text named in `aria-describedby` as the description.
4. A button called "Close", or your own `closeText`, straight after the title.

Everything behind the dialog is out of reach until it closes. The browser does this, not our code.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `dialog.test.tsx` and the files beside it.

| What                                                                                    | How                                          |
| --------------------------------------------------------------------------------------- | -------------------------------------------- |
| Focus starts on the title, after a mouse and after a keyboard                            | Focus, with your own state and with a ref    |
| Focus goes back to the button that opened it, for each way of closing                    | Focus, also when React removes the dialog    |
| Escape, the close button and a click outside close it once, and `onCancel` can refuse    | Events                                       |
| Selecting text and letting go outside does not close it                                  | Mouse, also without the browser's `closedby` |
| Tab stays inside                                                                         | Focus                                        |
| A second dialog closes alone, and focus goes back into the first                         | Focus and events                             |
| Enter sends a form, an error is read out, and typed words stay after closing             | Form data, focus and description             |
| Title and buttons stay visible with long content on a 320 by 568 phone                   | Measured                                     |
| A field in focus is not hidden under them                                                | Measured. In WebKit a part can be            |
| The page behind does not scroll, and is in the same place afterwards                     | Mouse wheel                                  |
| Long words wrap, also with text twice as large                                           | Measured on a 320px phone                    |
| Every story passes the axe rules, with the dialogs of Every State open                   | Storybook's accessibility check              |
| It moves once as it opens, and leaves nothing behind                                      | The browser's list of animations             |
| It opens without movement for people who ask for less motion                             | Simulated, in Chromium only                  |
| Its edge is visible in high contrast mode                                                | Simulated, in Chromium only                  |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack.
- A real phone, including the on-screen keyboard over a form and the page behind while a finger scrolls.
- Safari before 27.3. The code for it is tested by taking the new browser features away.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.
- A computer where scrollbars always take space. The page should keep its width when it opens; the tests only had scrollbars that
  float.

## Known limits

- Some screen readers may say the title twice: as the name of the dialog and as the heading in focus.
- If the button that opened the dialog is gone, focus goes to the top of the page. Move it yourself in `onClose`.
- In Safari, a dialog that is added to the page some time after a mouse click, for example after loading, cannot know which button
  was clicked. Keep the dialog on the page and change `open` instead.
- In Safari, a field that is partly under the title when it gets focus stays there.
- Some browsers let a second Escape close a dialog that refused the first.

## To check with VoiceOver

Open the With Form story in Safari and press Command and F5.

1. Move to "Write to the editor" and press Control, Option and Space. It should say that this is a dialog, and "Write to the editor".
2. Press Control, Option and the right arrow. It should say "Close, button", then the first field. It should never reach the page
   behind.
3. Move to Send and press it. It should say "Your letter", that it is wrong, and "Write your letter first."
4. Press Escape. It should go back to the button and say "Write to the editor, button".
5. Open the Question story and its dialog. It should also say "has 1,200 words. You cannot get them back."
