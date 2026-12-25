# Notice: accessibility

Last checked on 25 December 2026.

## Checked by tests

In Chromium, Firefox and WebKit, unless it says otherwise. The tests are in `notice.test.tsx` and the file beside it.

| What                                                                                   | How                             |
| -------------------------------------------------------------------------------------- | ------------------------------- |
| An error is an alert, success is a status, and a note has no role                      | Role                            |
| "Error:" and "Success:" stand in for the icon, and can be replaced                     | Text of the element             |
| Words added later land in the element that was already on the page                     | Compared before and after       |
| An empty notice takes no space                                                         | Measured                        |
| The red is at least 3:1 against page and wall. Words are never red                     | Calculated from the tokens      |
| Long words wrap, also with text twice as large                                         | Measured in a 288px space       |
| Every story passes the axe rules, including text contrast                              | Storybook's accessibility check |
| The edge of a notice shows in high contrast mode                                       | Simulated, in Chromium only     |

## Not checked

- **Any screen reader by hand:** VoiceOver, NVDA, JAWS or TalkBack. The tests show the right roles and words, not that they are
  read out.
- A real phone.
- Windows high contrast mode on a real Windows computer.
- Languages written from right to left.

## Known limits

- A success message that appears together with its box is often not read out. Keep the notice mounted and change its words.
- An error that is there when the page loads may or may not be read out, depending on the screen reader.

## To check with VoiceOver

Open the Success After A Click story in Safari and press Command and F5.

1. Move to Save and press Control, Option and Space. It should say "Success: Your story is saved."
2. Open Small After A Click and press Follow. It should say "Error: That did not work. Try again." at once.
3. Open the Note story and move to the notice. It should read the words, without calling them an alert.
